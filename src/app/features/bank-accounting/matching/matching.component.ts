import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Observable } from 'rxjs';
import { BankAccount, PaymentInstance, RefObject, CashBook } from '@app/core/models';
import { routesList } from '@app/constants';
import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';
import { PaymentMethodSelectContainer } from '@app/components/payment-method-select/payment-method-select.container';
import { MatchingMediatorService } from './matching-mediator.service';
import { NotMatchedResolver } from './not-matched.resolver';

@Component({
  selector: 'do-matching',
  templateUrl: './matching.component.html',
  styleUrls: ['./matching.component.scss'],
})
export class MatchingComponent implements OnInit, OnDestroy {
  public routesList: typeof routesList;

  public paymentInstances$: Observable<PaymentInstance[]>;

  constructor(
    public matchingMediatorService: MatchingMediatorService,
    private notMatchedResolver: NotMatchedResolver,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
  ) {}

  @ViewChild(PaymentMethodSelectContainer) public paymentMethodSelectContainer: PaymentMethodSelectContainer;

  public ngOnInit(): void {
    this.routesList = routesList;
  }

  public ngOnDestroy(): void {
    this.paymentInstanceFacadeService.clearPaymentInstance();
  }

  public onChangeTabs(): void {
    this.onSelectPaymentAccount();
    this.paymentMethodSelectContainer.clearPaymentSelect();
  }

  public onSelectRefObject(refObject: RefObject): void {
    const { id } = refObject;
    this.matchingMediatorService.selectRefObject(refObject);
    this.paymentInstances$ = this.notMatchedResolver.getPaidPaymentInstancesCounterByRefObjectId(id);
  }

  public onSelectPaymentAccount(paymentAccount?: BankAccount | CashBook): void {
    this.matchingMediatorService.selectRefObject({
      ...this.matchingMediatorService.selectedRefObject,
      selectedbankAccountIds: paymentAccount ? [paymentAccount?.id] : null,
    });
  }
}
