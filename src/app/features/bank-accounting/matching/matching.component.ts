import { Component, OnDestroy, OnInit } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import {
  InformationUnit,
  BankAccount,
  PaymentInstance,
  RefObject,
  TransactionAssign,
  CashBook,
  Matching,
} from '@app/core/models';
import { routesList } from '@app/constants';
import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';
import { MatchingMediatorService } from './matching-mediator.service';

@Component({
  selector: 'do-matching',
  templateUrl: './matching.component.html',
  styleUrls: ['./matching.component.scss'],
})
export class MatchingComponent implements OnInit, OnDestroy {
  isInfoUnitsLoading$: Observable<boolean>;

  paymentInstances$: Observable<PaymentInstance[]>;

  matchings$: Observable<Matching[]>;

  notMatchedInfoUnits: InformationUnit[] = [];

  clearSelection: Subject<void> = new Subject();

  infoUnits: InformationUnit[];

  transactionAssigns$: Observable<TransactionAssign[]>;

  selectedRefObject: RefObject;

  selectedPaymentAccount: BankAccount | CashBook;

  routesList: typeof routesList;

  constructor(
    public matchingMediatorService: MatchingMediatorService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
  ) {}

  public ngOnInit(): void {
    this.routesList = routesList;
    this.paymentInstances$ = this.paymentInstanceFacadeService.getAllPaymentInstances();
  }

  public ngOnDestroy(): void {
    this.paymentInstanceFacadeService.clearPaymentInstance();
  }

  public onSelectRefObject(refObject: RefObject): void {
    this.selectedRefObject = refObject;
    this.selectedPaymentAccount = null;
    this.matchingMediatorService.selectRefObject(refObject);
  }

  public onSelectPaymentAccount(paymentAccount: BankAccount | CashBook): void {
    this.selectedPaymentAccount = paymentAccount;
    this.matchingMediatorService.selectRefObject({
      ...this.selectedRefObject,
      // eslint-disable-next-line max-len
      bankAccountIds: paymentAccount?.id ? [paymentAccount?.id] : this.selectedRefObject?.bankAccountIds, // looks like we lose state here and can't come back to original;  it should be selectedbankAccountIds
    });
  }
}
