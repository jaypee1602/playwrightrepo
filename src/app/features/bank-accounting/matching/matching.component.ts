import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { PaymentMethodSelectContainer } from '@app/components/payment-method-select/payment-method-select.container';
import { routesList } from '@app/constants';
import {BankAccount, CashBook, PaymentInstance, PaymentInstanceResponse, RefObject} from '@app/core/models';
import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { filter, Observable } from 'rxjs';
import { MatchingMediatorService } from './matching-mediator.service';
import { NotMatchedResolver } from './not-matched.resolver';

@UntilDestroy()
@Component({
  selector: 'do-matching',
  templateUrl: './matching.component.html',
  styleUrls: ['./matching.component.scss'],
})
export class MatchingComponent implements OnInit, OnDestroy {
  public routesList: typeof routesList;

  public paymentInstances$: Observable<PaymentInstanceResponse>;

  constructor(
    public matchingMediatorService: MatchingMediatorService,
    private notMatchedResolver: NotMatchedResolver,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private router: Router,
  ) {}

  @ViewChild(PaymentMethodSelectContainer) public paymentMethodSelectContainer: PaymentMethodSelectContainer;

  public ngOnInit(): void {
    this.routesList = routesList;
    this.router.events
      .pipe(
        untilDestroyed(this),
        filter((ev) => ev instanceof NavigationEnd),
      )
      .subscribe(() => {
        this.onChangeTabs();
      });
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
