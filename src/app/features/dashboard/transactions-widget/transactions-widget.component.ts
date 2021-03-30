import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { getPaging, getPaymentsAll, EntityActions } from '@app/core/entities';
import { PaymentsService } from '@app/core/services';
import { Paging, Transaction } from '@app/core/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-transactions-widget',
  templateUrl: './transactions-widget.component.html',
})
export class TransactionsWidgetComponent implements OnInit {
  transactions: Transaction[] = [];

  isLoading = false;

  isPayments = false;

  paging$: Observable<Paging>;

  constructor(
    private store: Store<State>,
    private paymentsService: PaymentsService,
  ) {
    this.paging$ = this.store.select(getPaging);
  }

  ngOnInit() {
    this.store
      .select(getPaymentsAll)
      .pipe(untilDestroyed(this))
      .subscribe((payments) => {
        if (payments && payments.length) {
          this.getTransactions(payments);
          this.isPayments = !!payments;
        }
      });
  }

  getTransactions(payments) {
    this.isLoading = true;
    const paymentIds = payments.map((payment) => payment.id);
    this.paymentsService
      .getTransactions(paymentIds)
      .pipe(untilDestroyed(this))
      .subscribe(
        (data: any) => {
          this.isLoading = false;
          const transactionsArrays = data.map((item) => item.transactions);
          if (transactionsArrays?.length) {
            this.transactions = [...transactionsArrays.flat()];
            this.store.dispatch(
              EntityActions.TransactionsActions.TransactionsLoadSuccess({
                transactions: this.transactions,
                paging: null,
              }),
            );
          }
        },
        () => (this.isLoading = false),
      );
  }

  onPaginate({ page, size }) {
    // this.store.dispatch(EntityActions.TransactionsActions.TransactionsLoad({paymentId: this.paymentId, page, size}));
  }
}
