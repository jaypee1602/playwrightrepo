import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { map, Observable, Subject } from 'rxjs';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { EntityActions } from '@app/core/entities';
import {
  InformationUnit,
  InfoUnitStatusString,
  PaymentAccountObj,
  PaymentInstance,
  RefObject,
  TransactionAssign,
} from '@app/core/models';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { MatchingDifferenceAction, routesList } from '@app/constants';
import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';
import { InfoUnitFacadeService } from '@app/shared/services/info-unit/info-unit-facade.service';
import { MatchingMediatorService } from './matching-mediator.service';
import { MatchingFacadeService } from './matching-facade.service';

enum NavBar {
  notMatched,
  matched,
  transactionAssigns,
}

@UntilDestroy()
@Component({
  selector: 'do-matching',
  templateUrl: './matching.component.html',
  styleUrls: ['./matching.component.scss'],
})
export class MatchingComponent implements OnInit, OnDestroy {
  isInfoUnitsLoading$: Observable<boolean>;

  paymentInstances$: Observable<PaymentInstance[]>;

  notMatchedInfoUnits: InformationUnit[] = [];

  clearSelection: Subject<void> = new Subject();

  infoUnits: InformationUnit[];

  transactionAssigns$: Observable<TransactionAssign[]>;

  selectedRefObject: RefObject;

  selectedPaymentAccount: PaymentAccountObj;

  activeNav = NavBar.notMatched;

  navBar: typeof NavBar = NavBar;

  routesList: typeof routesList;

  constructor(
    private store: Store<State>,
    private changeRef: ChangeDetectorRef,
    private confirmDialogService: ConfirmDialogService,
    private matchingFacadeService: MatchingFacadeService,
    private infoUnitFacadeService: InfoUnitFacadeService,
    public matchingMediatorService: MatchingMediatorService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
  ) {}

  public ngOnInit(): void {
    this.routesList = routesList;
    this.isInfoUnitsLoading$ = this.infoUnitFacadeService.getInfoUnitsIsLoading();
    this.changeRef.detectChanges();
    this.infoUnitFacadeService.loadInfoUnits();
    this.paymentInstances$ = this.paymentInstanceFacadeService
      .getAllPaymentInstances()
      .pipe(map((paymentInstances) => paymentInstances.filter((paymentInstance) => paymentInstance?.paid)));
  }

  public onSelectRefObject(refObject: RefObject): void {
    this.selectedRefObject = refObject;
    this.selectedPaymentAccount = null;
    this.matchingMediatorService.selectRefObject(refObject);
    this.paymentInstanceFacadeService.loadPaymentInstancesByRefObjectId(
      refObject?.id,
      InfoUnitStatusString.PAID,
    );
  }

  public onSelectPaymentAccount(paymentAccount: PaymentAccountObj): void {
    this.selectedPaymentAccount = paymentAccount;
    this.matchingMediatorService.selectRefObject({
      ...this.selectedRefObject,
      bankAccountIds: this.selectedPaymentAccount?.id
        ? [this.selectedPaymentAccount?.id]
        : this.selectedRefObject.bankAccountIds,
    });
  }

  public ngOnDestroy(): void {
    this.paymentInstanceFacadeService.clearPaymentInstance();
  }

  // check if its working
  updateMatching(
    matchingObj: { paymentInstanceIds: number[]; transactionIds: number[] },
    matchedInfoUnits: InformationUnit[],
  ): void {
    this.store.dispatch(
      EntityActions.MatchingsActions.UpdateMatching({
        ...{
          ...matchingObj,
          informationUnitIds: matchingObj.paymentInstanceIds.filter((id) =>
            matchedInfoUnits.some((unit) => unit.id !== id),
          ),
        },
        differenceAction: MatchingDifferenceAction.PARTIAL_PAYMENT,
        matchingId: matchedInfoUnits[0].matching?.id,
      }),
    );
  }

  // move to matched component/module
  onDeleteMatching(id: number): void {
    this.confirmDialogService
      .open('views.dialogues.deleteMatching', undefined, undefined, 'dialog-danger')
      .pipe(untilDestroyed(this))
      .subscribe((result) => {
        if (result) {
          this.store.dispatch(
            EntityActions.MatchingsActions.DeleteMatching({ id, refObjectId: this.selectedRefObject?.id }),
          );
        }
      });
  }
}
