import { Component, OnInit } from '@angular/core';
import { PaymentInstance } from '@app/shared/models';
import { InfoUnitFacadeService } from '@app/shared/services/facade';
import { ConfirmDialogService, InfoUnitSummaryService } from '@app/shared/services/local';
import { InfoUnitsActions } from '@app/store/entities/infoUnits';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Actions, ofType } from '@ngrx/effects';
import { Observable, distinctUntilChanged, filter, of } from 'rxjs';
import { catchError, map, take, tap } from 'rxjs/operators';
import { MatchingGraphqlService } from '@app/shared/services/graphql/matching.graphql.service';
import { ActivatedRoute, Router } from '@angular/router';
import {
  MatchingConnection,
  PageType,
  Matching,
  PageInfo,
  PageChangeEmit,
} from '@app/shared/grapql/graphql-types';
import * as actions from '@app/store/entities/matchings/matchings.actions';
import { MatchingFacadeService } from '../matching-facade.service';
import { MatchingMediatorService, SelectedRefObject } from '../matching-mediator.service';

@UntilDestroy()
@Component({
  selector: 'do-matched',
  templateUrl: './matched.component.html',
  styleUrls: ['./matched.component.scss'],
})
export class MatchedComponent implements OnInit {
  public selectedMatchedTab: string;

  public selectedTabIndex: number = 1;

  public selectedBankAccountId: number;

  public matchings: Matching[];

  public pageInfo: PageInfo;

  public isMatchingsLoading = true;

  public matchingFilterDates$: Observable<Date[]>;

  public dates: string[];

  constructor(
    private confirmDialogService: ConfirmDialogService,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private matchingFacadeService: MatchingFacadeService,
    private infoUnitSummaryService: InfoUnitSummaryService,
    private matchingMediatorService: MatchingMediatorService,
    private actions$: Actions,
    private matchingGraphqlService: MatchingGraphqlService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  public ngOnInit(): void {
    this.onChangeRefObject();
    this.route.queryParams.subscribe((params) => {
      this.selectedMatchedTab = params?.selectedTab;
    });
  }

  public selectMonth(dateString: string): void {
    this.navigateToMonth(dateString);
    this.selectedMatchedTab = dateString;
    this.getMatching();
  }

  getMatching(pagingInfo?: PageChangeEmit) {
    this.matchingGraphqlService
      .getMatching({
        unitId: this.matchingMediatorService.selectedRefObject?.id.toString(),
        month: this.selectedMatchedTab,
        pageContext: {
          cursor: pagingInfo ? pagingInfo?.cursor : null,
          pageType: pagingInfo ? pagingInfo?.pageType : PageType.Next,
          pageSize: 10,
        },
      })
      .valueChanges.pipe(
        untilDestroyed(this),
        map((result) => result.data?.matchings || []),
      )
      .subscribe((res: MatchingConnection) => {
        if (res?.edges?.length > 0) {
          this.isMatchingsLoading = false;
          this.pageInfo = res.pageInfo;
          this.matchings = res.edges
            ?.map((edge) => edge.node)
            ?.map((matching) => {
              return {
                ...matching,
                transactionIds: matching.transactions.map((transaction) => Number(transaction.id)),
                journalEntryIds: matching.journalEntries.map((journalEntry) => Number(journalEntry.id)),
                paymentInstanceIds: matching.paymentInstances.map((paymentInstance) =>
                  Number(paymentInstance.id),
                ),
              };
            });
        }
      });
  }

  public deleteMatching(id: number): void {
    const tab = this.selectedMatchedTab;
    this.confirmDialogService
      .open('views.dialogues.deleteMatching', undefined, undefined, 'dialog-danger')
      .pipe(untilDestroyed(this))
      .subscribe((result) => {
        if (result) {
          this.matchingFacadeService
            .deleteMatching(id, this.matchingMediatorService.selectedRefObject?.id)
            .pipe(
              map(() => {
                this.matchings = this.matchings.filter((item) => item.id !== id.toString());

                if (this.matchings.length === 0) {
                  this.dates = this.dates.filter((date) => date !== tab);
                }
                actions.DeleteMatchingSuccess({
                  id,
                  refObjectId: this.matchingMediatorService.selectedRefObject?.id,
                });
              }),
              catchError((error) => of(actions.DeleteMatchingFail({ error }))),
            )
            .subscribe();
        }
      });
  }

  public displaySummary(paymentInstance: PaymentInstance): void {
    if (paymentInstance?.document?.id) {
      this.infoUnitFacadeService.loadInfoUnitById(paymentInstance?.document?.id);
      this.actions$
        .pipe(
          take(1),
          untilDestroyed(this),
          ofType(InfoUnitsActions.loadInfoUnitByIdSuccess),
          map(({ infoUnit }) => infoUnit),
          tap((infoUnit) => {
            this.infoUnitSummaryService.openSummaryDialog(infoUnit);
          }),
        )
        .subscribe();
    }
  }

  private onChangeRefObject(): void {
    this.matchingMediatorService.selectedRefObject$
      .pipe(
        distinctUntilChanged(),
        filter((refObject: SelectedRefObject) => !!refObject?.nodeType),
        untilDestroyed(this),
      )
      .subscribe(({ id, selectedbankAccountIds }) => {
        this.matchingGraphqlService.getMatchingMonths(id.toString()).subscribe((res) => {
          this.dates = res.sort((a, b) => new Date(a).getTime() - new Date(b).getTime());
          this.selectedTabIndex = this.dates?.indexOf(this.selectedMatchedTab);
        });
      });
  }

  navigateToMonth(month: string) {
    const queryParams = { selectedTab: month };
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams,
      queryParamsHandling: 'merge',
    });
  }
}
