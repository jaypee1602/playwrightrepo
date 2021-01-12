import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable, Subject} from 'rxjs';
import {getPaymentsAll, EntityActions} from '@app/core/entities';
import {Paging, PaymentAccountObj, Transaction, PaymentAccountType} from '@app/core/models';
import {PaymentsService} from '@app/core/services';
import {ActivatedRoute} from '@angular/router';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

declare interface FilterValues {
  paymentId?: number;
  refObjectId?: number;
}

@UntilDestroy()
@Component({
  selector: 'do-transactions',
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.scss']
})
export class TransactionsComponent implements OnInit {

  transactions: Transaction[];
  paging$: Observable<Paging>;
  paymentId: number;
  refObjectId: number;
  currency: string;
  isPayments = false;
  selectedPaymentValue: PaymentAccountObj | '';
  selectedRefObjectId: string;
  filterTransactionsValues: FilterValues;
  paramPaymentId: number;
  isLoading = false;


  @Input() isSelection: boolean;
  @Input() clearSelection: Subject<any>;
  @Output() onSelectTransactions = new EventEmitter<any>();

  constructor(
    private store: Store<State>,
    private paymentsService: PaymentsService,
    private route: ActivatedRoute
  ) {
    this.store.select(getPaymentsAll)
      .pipe(untilDestroyed(this))
      .subscribe((
        payments => {
          if (payments && payments.length) {
            this.getTransactions(payments);
            this.isPayments = !!payments;
          }
        }
      ));
    this.route.queryParams
      .pipe(untilDestroyed(this))
      .subscribe(params => {
        this.paramPaymentId = Number(params.accId);
        if (this.paramPaymentId) {
          this.selectedPaymentValue = {type: PaymentAccountType.BANK_ACCOUNT, id: this.paramPaymentId || null};
        }
      });
  }

  ngOnInit() {
  }

  getTransactions(payments) {
    this.isLoading = true;
    const paymentIds = payments.map(payment => payment.id);
    this.paymentsService.getTransactions(paymentIds)
      .pipe(untilDestroyed(this))
      .subscribe(
        (data: any) => {
          this.isLoading = false;
          const transactionsArrays = data.map(item => item.transactions);
          if (transactionsArrays && transactionsArrays.length) {
            this.transactions = [].concat.apply([], transactionsArrays);
            // TODO: remove this two lines (this lines only for filtering view) when import bank API would import more that one bank
            this.transactions[0].account.id = 2;
            this.transactions[2].account.refObjectId = 1;
            this.store.dispatch(EntityActions.TransactionsActions.TransactionsLoadSuccess({transactions: this.transactions, paging: null}));
            if (this.paramPaymentId) {
              this.selectedPaymentValue = {type: PaymentAccountType.BANK_ACCOUNT, id: this.paramPaymentId};
            }
          }
        },
        () =>  this.isLoading = false
      );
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
}
