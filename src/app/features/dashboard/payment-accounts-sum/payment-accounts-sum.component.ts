import { RefObjectService } from '@app/core/services';
import { Component } from '@angular/core';
import { combineLatest } from 'rxjs';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { getPaymentsAll } from '@app/core/entities';
import { NodeTypeIds, PaymentAccount } from '@app/core/models';
import { routesList } from '@app/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

interface PaymentAccountsSum {
  refObjectName: string;
  paymentAccounts: PaymentAccount[];
}

@UntilDestroy()
@Component({
  selector: 'do-payment-accounts-sum',
  templateUrl: './payment-accounts-sum.component.html',
  styleUrls: ['./payment-accounts-sum.component.scss'],
})
export class PaymentAccountsSumComponent {
  public paymentAccountsSumArray: PaymentAccountsSum[];

  public routesList: any;

  constructor(
    private store: Store<State>,
    private refObjectService: RefObjectService,
  ) {
    this.routesList = routesList;

    combineLatest([
      this.refObjectService.refObjects$,
      this.store.select(getPaymentsAll),
    ])
      .pipe(untilDestroyed(this))
      .subscribe(([refList, payments]) => {
        this.paymentAccountsSumArray = [];
        refList.forEach((refObject) => {
          // filter refObjects with RefEstate type
          if (refObject.nodeType === NodeTypeIds.RefEstate) {
            return;
          }
          const refObjName =
            refObject.name ||
            `${refObject.firstName}${
              refObject.lastName ? ` ${refObject.lastName}` : ''
            }`;
          const accounts = payments.filter(
            (paymentAccount) => paymentAccount.refObjectId === refObject.id,
          );
          this.paymentAccountsSumArray.push({
            refObjectName: refObjName,
            paymentAccounts: accounts,
          });
        });
      });
  }
}
