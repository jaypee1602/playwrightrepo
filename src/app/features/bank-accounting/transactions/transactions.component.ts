import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable, Subject, Subscription} from 'rxjs';
import {getPaymentsAll} from '@app/core/entities';
import {Paging, Transaction} from '@app/core/models';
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
  selectedId: any;
  selectedRefObjectId: string;
  filterTransactionsValues: FilterValues;
  accountType = 'bankAccount';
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
          const bankPayments = payments.filter(account => account.accountType === this.accountType);
          this.getTransactions(bankPayments);
          this.isPayments = !!bankPayments;
        }
      }
    ));
    this.subscription.add(paymentsSubscription);
    this.route.queryParams.subscribe(params => {
      this.selectedId = +params.accId;
    });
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
          // TODO: remove this two lines when import bank API will work correct
          this.transactions[0].account.id = 1;
          this.transactions[2].account.refObjectId = 1;
          this.store.dispatch(TransactionsActions.TransactionsLoadSuccess({transactions: this.transactions, paging: null}));
        }
      }
    );
    this.subscription.add(transactionsSubscription);
  }

  onSelectPaymentAccount(payment) {
    if (payment && payment.id) {
      this.paymentId = payment.id;
      this.filterTransactionsValues = {...{paymentId: payment.id}};
      if (this.refObjectId) {
        this.selectedRefObjectId = this.selectedRefObjectId === '' ? null : '';
      }
    } else {
      this.filterTransactionsValues = null;
    }
  }

  onSelectRefObject(refObject) {
    if (refObject && refObject.id) {
      this.refObjectId = refObject.id;
      this.filterTransactionsValues = {...{refObjectId: refObject.id}};
      if (this.paymentId) {
        this.selectedId = this.selectedId === '' ? null : '';
      }
    } else {
      this.filterTransactionsValues = null;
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
    this.selectedId = this.selectedId === '' ? null : '';
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
