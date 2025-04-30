import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { BankAccount, CashBook, PaymentAccountObj, State } from '@app/shared/models';
import { FormBuilder, FormGroup } from '@angular/forms';
import { combineLatest, Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { getFilteredPayments, getPaymentsAll } from '@app/store/entities/payments';
import { CashBooksActions, getCashBooksAll } from '@app/store/entities/cashBooks';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { FloatLabelType, MatFormFieldAppearance } from '@angular/material/form-field';
import { PaymentMethodSelectComponent } from './payment-method-select.component';

@UntilDestroy()
@Component({
  selector: 'do-payment-method-select-container',
  templateUrl: './payment-method-select.container.html',
})
export class PaymentMethodSelectContainerComponent {
  _formGroup: FormGroup;

  paymentAccounts$: Observable<[BankAccount[], CashBook[]] | BankAccount[] | CashBook[]>;

  cashBookAccounts: CashBook[] = [];

  @Input() selectedValue: PaymentAccountObj;

  @Input() disabled: boolean;

  @Input() tooltip: string;

  @Input() floatLabel: FloatLabelType;

  @Input() forceFloatLabel: boolean;

  @Input() limitByRefObject: number;

  @Input() appearance: MatFormFieldAppearance;

  @Input() filterPaymentAccountsBy: string[] = [];

  @Output() selectPaymentAccount = new EventEmitter<BankAccount | CashBook>();

  @Output() selectOnlyPaymentAccount = new EventEmitter<BankAccount | CashBook>();

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;
    }
  }

  @Input() set displayCashBooks(displayCashBooks: boolean) {
    if (displayCashBooks) {
      this.getCashBookAccounts();
      this.getAllPaymentAccounts();
    }
  }

  @ViewChild(PaymentMethodSelectComponent) public paymentMethodSelectComponent: PaymentMethodSelectComponent;

  constructor(
    private fb: FormBuilder,
    private store: Store<State>,
  ) {
    this.getBankAccounts();
    this._formGroup = this.fb.group({
      paymentAccount: [''],
    });
  }

  getBankAccounts(): void {
    this.paymentAccounts$ = this.store.select(getPaymentsAll);
  }

  getCashBookAccounts(): void {
    this.store
      .select(getCashBooksAll)
      .pipe(untilDestroyed(this))
      .subscribe((cashBooks) => {
        this.cashBookAccounts = cashBooks;
      });

    if (this.cashBookAccounts && !this.cashBookAccounts.length) {
      this.store.dispatch(CashBooksActions.CashBooksLoad());
    }
  }

  getAllPaymentAccounts(): void {
    this.paymentAccounts$ = combineLatest([
      this.filterPaymentAccountsBy.length > 0
        ? this.store.select(getFilteredPayments, this.filterPaymentAccountsBy)
        : this.store.select(getPaymentsAll),
      this.store.select(getCashBooksAll),
    ]);
  }

  public clearPaymentSelect(): void {
    this.paymentMethodSelectComponent.clearSelect();
  }
}
