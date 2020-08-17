import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable, Subject, Subscription} from 'rxjs';
import {getPaymentsAll} from '@app/core/entities';
import {Paging, PaymentAccountObj, Transaction, PaymentAccountType} from '@app/core/models';
import {PaymentsService} from '@app/core/services';
import {ActivatedRoute} from '@angular/router';
import {TransactionsActions} from '@app/core/entities/transactions';

declare interface FilterValues {
  paymentId?: number;
  refObjectId?: number;
}

@Component({
  selector: 'do-transactions',
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.scss']
})
export class TransactionsComponent implements OnInit, OnDestroy {

  transactions: Transaction[];
  paging$: Observable<Paging>;
  paymentId: number;
  refObjectId: number;
  currency: string;
  isPayments = true;
  selectedPaymentValue: PaymentAccountObj | '';
  selectedRefObjectId: string;
  filterTransactionsValues: FilterValues;
  paramPaymentId: number;
  isLoading = false;

  private subscription: Subscription = new Subscription();

  @Input() isSelection: boolean;
  @Input() clearSelection: Subject<any>;
  @Output() onSelectTransactions = new EventEmitter<any>();

  constructor(
    private store: Store<State>,
    private paymentsService: PaymentsService,
    private route: ActivatedRoute
  ) {
    const paymentsSubscription = this.store.select(getPaymentsAll).subscribe((
      payments => {
        if (payments && payments.length) {
          this.getTransactions(payments);
          this.isPayments = !!payments;
        }
      }
    ));
    const routeSubscription = this.route.queryParams.subscribe(params => {
      this.paramPaymentId = Number(params.accId);
      if (this.paramPaymentId) {
        this.selectedPaymentValue = {type: PaymentAccountType.BANK_ACCOUNT, id: this.paramPaymentId || null};
      }
    });
    this.subscription.add(paymentsSubscription).add(routeSubscription);
  }

  ngOnInit() {
  }

  getTransactions(payments) {
    this.isLoading = true;
    const paymentIds = payments.map(payment => payment.id);
    const transactionsSubscription = this.paymentsService.getTransactions(paymentIds).subscribe(
      (data: any) => {
        this.isLoading = false;
        const transactionsArrays = data.map(item => item.transactions);
        if (transactionsArrays && transactionsArrays.length) {
          this.transactions = [].concat.apply([], transactionsArrays);
          // TODO: remove this two lines (this lines only for filtering view) when import bank API would import more that one bank
          this.transactions[0].account.id = 2;
          this.transactions[2].account.refObjectId = 1;
          this.store.dispatch(TransactionsActions.TransactionsLoadSuccess({transactions: this.transactions, paging: null}));
          if (this.paramPaymentId) {
            this.selectedPaymentValue = {type: PaymentAccountType.BANK_ACCOUNT, id: this.paramPaymentId};
          }
        }
      }
    );
    this.subscription.add(transactionsSubscription);
  }

  onSelectPaymentAccount(payment) {
    if (payment && payment.id) {
      this.paymentId = payment.id;
      this.filterTransactionsValues = {...{paymentId: payment.id, refObjectId: null}};
      if (this.refObjectId) {
        this.selectedRefObjectId = this.selectedRefObjectId === null ? '' : null;
      }
    } else {
      const refObjectId = this.filterTransactionsValues && this.filterTransactionsValues.refObjectId || null;
      this.filterTransactionsValues = {...{paymentId: null, refObjectId}};

    }
  }

  onSelectRefObject(refObject) {
    if (refObject && refObject.id) {
      this.refObjectId = refObject.id;
      this.filterTransactionsValues = {...{refObjectId: refObject.id, paymentId: null}};
      if (this.paymentId) {
        this.selectedPaymentValue = this.selectedPaymentValue === null ? '' : null;
      }
    } else {
      const paymentId = this.filterTransactionsValues && this.filterTransactionsValues.paymentId || null;
      this.filterTransactionsValues = {...{refObjectId: null, paymentId}};
    }
  }

  onPaginate({page, size}) {
    // this.store.dispatch(TransactionsActions.TransactionsLoad({paymentId: this.paymentId, page, size}));
  }

  clearFilters(event) {
    event.preventDefault();
    this.filterTransactionsValues = null;
    // Triggering input change in selects value
    this.selectedRefObjectId = this.selectedRefObjectId === '' ? null : '';
    this.selectedPaymentValue = this.selectedPaymentValue === null ? '' : null;
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
