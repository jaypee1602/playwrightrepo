import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { PaymentMethodSelectContainer } from '@app/shared/components/payment-method-select/payment-method-select.container';
import { routesList } from '@app/shared/constants';
import { BankAccount, CashBook, RefObject } from '@app/shared/models';
import { PaymentInstanceFacadeService } from '@app/shared/services/facade';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { filter } from 'rxjs';
import { MatchingMediatorService } from './matching-mediator.service';

@UntilDestroy()
@Component({
  selector: 'do-matching',
  templateUrl: './matching.component.html',
  styleUrls: ['./matching.component.scss'],
})
export class MatchingComponent implements OnInit, OnDestroy {
  public routesList: typeof routesList;

  constructor(
    public matchingMediatorService: MatchingMediatorService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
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
        if (!this.activatedRoute.snapshot.queryParamMap?.keys?.length) {
          this.onChangeTabs();
        }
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
    this.matchingMediatorService.selectRefObject(refObject);
  }

  public onSelectPaymentAccount(paymentAccount?: BankAccount | CashBook): void {
    this.matchingMediatorService.selectRefObject({
      ...this.matchingMediatorService.selectedRefObject,
      selectedbankAccountIds: paymentAccount ? [paymentAccount?.id] : null,
    });
  }
}
