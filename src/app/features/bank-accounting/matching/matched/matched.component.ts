import { Component, OnDestroy, OnInit } from '@angular/core';
import { InformationUnit, Matching, PaymentInstance } from '@app/core/models';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { distinctUntilChanged, filter, Observable, skip, tap } from 'rxjs';
import { State } from '@app/core/store';
import { EntityActions, getTransactionsIsLoading } from '@app/core/entities';
import { InfoUnitFacadeService } from '@app/shared/services/info-unit/info-unit-facade.service';
import { InfoUnitSummaryService } from '@app/core/services';
import { MatchingFacadeService } from '../matching-facade.service';
import { MatchingMediatorService, SelectedRefObject } from '../matching-mediator.service';
import { MatchedResolver } from './matched.resolver';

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

  public isTransactionsLoading$: Observable<boolean>;

  public isPaymentInstancesLoading$: Observable<boolean>;

  constructor(
    private store: Store<State>,
    private matchedResolver: MatchedResolver,
    private confirmDialogService: ConfirmDialogService,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private matchingFacadeService: MatchingFacadeService,
    private infoUnitSummaryService: InfoUnitSummaryService,
    private matchingMediatorService: MatchingMediatorService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
  ) {}

  public ngOnInit(): void {
    this.onChangeRefObject();
    this.isMatchingsLoading$ = this.matchingFacadeService.isMatchingsLoading();
    this.matchingFilterDates$ = this.matchingFacadeService
      .getMatchigsCreateDate()
      .pipe(tap((val) => console.log(val)));
    this.isTransactionsLoading$ = this.store.select(getTransactionsIsLoading);
    this.isPaymentInstancesLoading$ = this.paymentInstanceFacadeService.isPaymentInstancesLoading();
  }

  public ngOnDestroy(): void {
    this.clearTransactions();
    this.matchingFacadeService.clearMatchings();
    this.paymentInstanceFacadeService.clearPaymentInstance();
  }

  public selectMonth(dateString: string): void {
    this.selectedMatchedTab = dateString;
    this.matchings$ = this.getMatchings({
      month: dateString,
      accountId: this.selectedBankAccountId,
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
      this.infoUnitFacadeService
        .getInfoUnitById(paymentInstance?.informationUnitId)
        .pipe(untilDestroyed(this))
        .subscribe((informationUnit: InformationUnit) => {
          this.infoUnitSummaryService.openSummaryDialog(informationUnit);
        });
    }
  }

  private clearTransactions(): void {
    this.store.dispatch(EntityActions.TransactionsActions.ClearTransactionsState());
  }

  private getMatchings(filters: { month: string; accountId: number }) {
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
        this.matchedResolver.loadPaymentInstancesByRefObjectId(id);
        this.matchedResolver.transactionsLoadByRefObjectBankAccountIds(selectedbankAccountIds);
        this.matchedResolver.loadMatchings();
        this.matchings$ = this.getMatchings({
          month: this.selectedMatchedTab,
          accountId: this.selectedBankAccountId,
        });
      });
  }
}
