import { Component, OnDestroy, OnInit } from '@angular/core';
import { InformationUnit, Matching, PaymentInstance, RefObject } from '@app/core/models';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { distinctUntilChanged, filter, Observable, skip } from 'rxjs';
import { State } from '@app/core/store';
import { EntityActions, getTransactionsIsLoading } from '@app/core/entities';
import { InfoUnitFacadeService } from '@app/shared/services/info-unit/info-unit-facade.service';
import { InfoUnitSummaryService } from '@app/core/services';
import { MatchingFacadeService } from '../matching-facade.service';
import { MatchingMediatorService } from '../matching-mediator.service';
import { MatchedResolver } from './matched.resolver';

@UntilDestroy()
@Component({
  selector: 'do-matched',
  templateUrl: './matched.component.html',
  styleUrls: ['./matched.component.scss'],
})
export class MatchedComponent implements OnInit, OnDestroy {
  public selectedNotMatchedTab: string;

  public matchings$: Observable<Matching[]>;

  public isMatchingsLoading$: Observable<boolean>;

  public matchingFilterDates$: Observable<Date[]>;

  public isTransactionsLoading$: Observable<boolean>;

  public isPaymentInstancesLoading$: Observable<boolean>;

  constructor(
    private store: Store<State>,
    private confirmDialogService: ConfirmDialogService,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private matchingFacadeService: MatchingFacadeService,
    private infoUnitSummaryService: InfoUnitSummaryService,
    private matchingMediatorService: MatchingMediatorService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private matchedResolver: MatchedResolver,
  ) {}

  public ngOnInit(): void {
    this.onChangeRefObject();
    this.isTransactionsLoading$ = this.store.select(getTransactionsIsLoading);
    this.isMatchingsLoading$ = this.matchingFacadeService.isMatchingsLoading();
    this.matchingFilterDates$ = this.matchingFacadeService.getMatchigsCreateDate();
    this.isPaymentInstancesLoading$ = this.paymentInstanceFacadeService.isPaymentInstancesLoading();
  }

  public ngOnDestroy(): void {
    this.paymentInstanceFacadeService.clearPaymentInstance();
  }

  public selectMonth(dateString: string): void {
    this.selectedNotMatchedTab = dateString;
    this.matchings$ = this.matchingFacadeService.getMatchingsByDate(dateString);
  }

  public deleteMatching(id: number): void {
    this.confirmDialogService
      .open('views.dialogues.deleteMatching', undefined, undefined, 'dialog-danger')
      .pipe(untilDestroyed(this))
      .subscribe((result) => {
        if (result) {
          this.store.dispatch(
            EntityActions.MatchingsActions.DeleteMatching({
              id,
              refObjectId: this.matchingMediatorService?.selectedRefObject?.id,
            }),
          );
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

  private onChangeRefObject(): void {
    this.matchingMediatorService.selectedRefObject$
      .pipe(
        skip(1),
        distinctUntilChanged(),
        filter((refObject: RefObject) => !!refObject?.nodeType),
        untilDestroyed(this),
      )
      .subscribe(({ id, bankAccountIds }) => {
        this.matchedResolver.loadPaymentInstancesByRefObjectId(id);
        this.matchedResolver.transactionsLoadByRefObjectBankAccountIds(bankAccountIds);
      });
  }
}
