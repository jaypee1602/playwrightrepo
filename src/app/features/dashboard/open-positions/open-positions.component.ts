import { Component } from '@angular/core';
import {
  getCreditorsTotalAmount,
  getDebtorsTotalAmount,
} from '@app/features/dashboard/dashboard.selectors';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { AccountTotalsDescriptor } from '@app/core/models';

@UntilDestroy()
@Component({
  selector: 'do-open-positions',
  templateUrl: './open-positions.component.html',
})
export class OpenPositionsComponent {
  creditorsTotalAmountAccounts = 0;

  debtorsTotalAmountAccounts = 0;

  doughnutChartLabels = ['Verbindlichkeiten', 'Forderungen'];

  constructor(private store: Store<State>) {
    store
      .select(getCreditorsTotalAmount)
      .pipe(untilDestroyed(this))
      .subscribe(
        (
          creditorAccounts: {
            refObjectId: number;
            amountCalculations: AccountTotalsDescriptor[];
          }[],
        ) => {
          this.creditorsTotalAmountAccounts = 0;
          creditorAccounts.forEach((item) => {
            if (
              item &&
              item.amountCalculations &&
              item.amountCalculations.length
            ) {
              this.creditorsTotalAmountAccounts += item.amountCalculations.reduce(
                (curr, { totalAmount }) => curr + totalAmount,
                0,
              );
            }
          });
        },
      );
    store
      .select(getDebtorsTotalAmount)
      .pipe(untilDestroyed(this))
      .subscribe(
        (
          debtorAccounts: {
            refObjectId: number;
            amountCalculations: AccountTotalsDescriptor[];
          }[],
        ) => {
          this.debtorsTotalAmountAccounts = 0;
          debtorAccounts.forEach((item) => {
            if (
              item &&
              item.amountCalculations &&
              item.amountCalculations.length
            ) {
              this.debtorsTotalAmountAccounts += item.amountCalculations.reduce(
                (curr, { totalAmount }) => curr + totalAmount,
                0,
              );
            }
          });
        },
      );
  }
}
