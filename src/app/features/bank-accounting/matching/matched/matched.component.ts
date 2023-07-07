import { Component, OnDestroy, OnInit } from '@angular/core';
import { Actions, ofType } from '@ngrx/effects';
import { map, tap } from 'rxjs/operators';
import { Matching, PaymentInstance } from '@app/core/models';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { distinctUntilChanged, filter, Observable, skip } from 'rxjs';
import { InfoUnitFacadeService } from '@app/shared/services/info-unit/info-unit-facade.service';
import { InfoUnitSummaryService, RefObjectService } from '@app/core/services';
import { InfoUnitsActions } from '@app/core/entities/infoUnits';
import { MatchingFacadeService } from '../matching-facade.service';
import { MatchingMediatorService, SelectedRefObject } from '../matching-mediator.service';

@UntilDestroy()
@Component({
  selector: 'do-matched',
  templateUrl: './matched.component.html',
  styleUrls: ['./matched.component.scss'],
})
export class MatchedComponent implements OnInit, OnDestroy {
  public selectedMatchedTab: string;

  public selectedBankAccountId: number;

  public matchings$: Observable<Matching[]>;

  public isMatchingsLoading$: Observable<boolean>;

  public matchingFilterDates$: Observable<Date[]>;

  constructor(
    private refObjectService: RefObjectService,
    private confirmDialogService: ConfirmDialogService,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private matchingFacadeService: MatchingFacadeService,
    private infoUnitSummaryService: InfoUnitSummaryService,
    private matchingMediatorService: MatchingMediatorService,
    private actions$: Actions,
  ) {}

  public ngOnInit(): void {
    this.onChangeRefObject();
    this.isMatchingsLoading$ = this.matchingFacadeService.isMatchingsLoading();
    this.matchingFilterDates$ = this.matchingFacadeService.getMatchigsCreateDate();
  }

  public ngOnDestroy(): void {
    this.matchingFacadeService.clearMatchings();
  }

  public selectMonth(dateString: string): void {
    this.selectedMatchedTab = dateString;
    this.matchings$ = this.getMatchings({
      month: dateString,
      accountId: this.selectedBankAccountId,
      refObjectId: this.refObjectService.getLastStoredRefObjectId(),
    });
  }

  public deleteMatching(id: number): void {
    this.confirmDialogService
      .open('views.dialogues.deleteMatching', undefined, undefined, 'dialog-danger')
      .pipe(untilDestroyed(this))
      .subscribe((result) => {
        if (result) {
          this.matchingFacadeService.deleteMatching(id, this.matchingMediatorService.selectedRefObject?.id);
        }
      });
  }

  public displaySummary(paymentInstance: PaymentInstance): void {
    if (paymentInstance?.informationUnitId) {
      this.infoUnitFacadeService.loadInfoUnitById(paymentInstance?.informationUnitId);
      this.actions$
        .pipe(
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

  private getMatchings(filters: { month: string; accountId: number; refObjectId: number }) {
    return this.matchingFacadeService.getMatchingsByFilters(filters);
  }

  private onChangeRefObject(): void {
    this.matchingMediatorService.selectedRefObject$
      .pipe(
        skip(1),
        distinctUntilChanged(),
        filter((refObject: SelectedRefObject) => !!refObject?.nodeType),
        untilDestroyed(this),
      )
      .subscribe(({ id, selectedbankAccountIds }) => {
        const selectedAccountIds = selectedbankAccountIds as number[];
        this.selectedBankAccountId = selectedAccountIds?.length > 1 ? null : selectedbankAccountIds?.[0];
        this.matchings$ = this.getMatchings({
          refObjectId: id,
          month: this.selectedMatchedTab,
          accountId: this.selectedBankAccountId,
        });
      });
  }
}
