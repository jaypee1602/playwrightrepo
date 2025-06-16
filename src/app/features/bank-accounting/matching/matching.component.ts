import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { PaymentMethodSelectContainerComponent } from '@app/shared/components/payment-method-select/payment-method-select.container';
import { routesList } from '@app/shared/constants';
import { BankAccount, CashBook, RefObject } from '@app/shared/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { filter } from 'rxjs';
import { MatchingMediatorService } from './matching-mediator.service';
import { tap } from 'rxjs/operators';

@UntilDestroy()
@Component({
  selector: 'do-matching',
  templateUrl: './matching.component.html',
  styleUrls: ['./matching.component.scss'],
})
export class MatchingComponent implements OnInit {
  public routesList: typeof routesList;

  public hideBankFilter: boolean;

  constructor(
    public matchingMediatorService: MatchingMediatorService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
  ) {}

  @ViewChild(PaymentMethodSelectContainerComponent)
  public paymentMethodSelectContainer: PaymentMethodSelectContainerComponent;

  public ngOnInit(): void {
    this.routesList = routesList;
    this.hideBankFilter = this.router.url.indexOf(this.routesList.documentAssign) > -1;
    this.router.events
      .pipe(
        untilDestroyed(this),
        tap(() => {
          this.hideBankFilter = this.router.url.indexOf(this.routesList.documentAssign) > -1;
        }),
        filter((ev) => ev instanceof NavigationEnd),
      )
      .subscribe(() => {
        if (!this.activatedRoute.snapshot.queryParamMap?.keys?.length) {
          this.onChangeTabs();
        }
      });
  }

  public onChangeTabs(): void {
    this.onSelectPaymentAccount();
    this.paymentMethodSelectContainer.clearPaymentSelect();
  }

  public onSelectRefObject(refObject: RefObject): void {
    this.matchingMediatorService.selectRefObject(refObject);
  }

  public onSelectPaymentAccount(paymentAccount?: BankAccount | CashBook): void {
    this.router.navigate([], {
      queryParams: {
        accountId: paymentAccount ? paymentAccount.id : null,
      },
      relativeTo: this.activatedRoute,
      queryParamsHandling: 'merge',
    });
    this.matchingMediatorService.selectRefObject({
      ...this.matchingMediatorService.selectedRefObject,
      selectedbankAccountIds: paymentAccount ? [paymentAccount?.id] : null,
    });
  }
}
