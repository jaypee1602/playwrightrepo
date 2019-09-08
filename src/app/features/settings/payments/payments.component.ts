import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {PaymentsActions} from '@app/core/entities/payments';
import {EntityActions, getPaymentsAll, getPaymentsIsLoading} from '@app/core/entities';
import {State} from '@app/core/store';
import {Observable} from 'rxjs';
import {ConfirmDialogService} from '@app/core/services';

@Component({
  selector: 'do-payment',
  templateUrl: './payments.component.html',
  styleUrls: ['./payments.component.scss']
})
export class PaymentsComponent implements OnInit {

  payments$: Observable<any[]>;
  isLoading$: Observable<boolean>;
  paymentName: string;
  selectedPayment: any;

  constructor(
    private store: Store<State>,
    private confirmDialogService: ConfirmDialogService
  ) {
    this.store.dispatch(PaymentsActions.PaymentsLoad());
    this.payments$ = this.store.select(getPaymentsAll);
    this.isLoading$ = this.store.select(getPaymentsIsLoading);
  }

  ngOnInit() {
  }

  onSelectPaymentForEdit(payment) {
    this.selectedPayment = payment;
    this.paymentName = payment.name;
  }

  onUpsertPayment(payment) {
    this.store.dispatch(EntityActions.PaymentsActions.UpsertPayment({payment}));
  }

  onDeletePayment(id) {
    this.confirmDialogService
      .open('Wollen Sie das Payment wirklich löschen?')
      .subscribe(result => {
        if (result) {
          this.store.dispatch(EntityActions.PaymentsActions.DeletePayment({id}));
          this.checkDeletedPayment(id);
        }
      });
  }

  checkDeletedPayment(paymentId) {
    if (this.selectedPayment && this.selectedPayment.id === paymentId) {
      this.selectedPayment = null;
      this.paymentName = null;
    }
  }

  onResetForm() {
    this.paymentName = null;
  }

}
