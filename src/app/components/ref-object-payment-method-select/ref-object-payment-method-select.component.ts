import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import {PaymentAccountInterface} from '@app/core/models';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {ApiService} from '@app/core/services';

@Component({
  selector: 'do-ref-object-payment-method-select',
  templateUrl: './ref-object-payment-method-select.component.html',
  styleUrls: ['./ref-object-payment-method-select.component.css']
})
export class RefObjectPaymentMethodSelectComponent implements OnInit, OnChanges {
  // tslint:disable-next-line:variable-name
  _disabled: boolean;
  // tslint:disable-next-line:variable-name
  _formGroup: FormGroup;
  // tslint:disable-next-line:variable-name
  _paymentAccounts: Array<PaymentAccountInterface>;

  @Output() onSelectPaymentAccount = new EventEmitter<PaymentAccountInterface>();

  @Input() set disabled(disabled: boolean) {
    this._disabled = disabled;
  }

  @Input() set formGroup(formGroup: FormGroup) {
    this._formGroup = formGroup;
  }

  @Input() selectedId: number;

  @Input() selectedRefObjectId: number;

  constructor(private fb: FormBuilder, private store: Store<State>, private apiService: ApiService) {
    this.disabled = true;
    this._formGroup = this.fb.group({
      paymentAccountId: ['']
    });
  }


  ngOnChanges(changes: SimpleChanges): void {
    if (changes.selectedRefObjectId && changes.selectedRefObjectId.currentValue) {
      this.apiService.getPaymentAccountsOfRefObject(changes.selectedRefObjectId.currentValue)
        .subscribe(data => this._paymentAccounts = data);
    }
  }

  selectPaymentMethod(id) {
    const paymentAccount = this._paymentAccounts.find(account => account.id === id);
    this.onSelectPaymentAccount.emit(paymentAccount);
    if (paymentAccount) {
      this._formGroup.controls.paymentAccountId.patchValue(paymentAccount.id);
    }
  }

  ngOnInit() {
  }

}
