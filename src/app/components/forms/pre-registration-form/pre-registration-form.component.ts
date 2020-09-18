import {Component, EventEmitter, Input, Output, OnInit, ChangeDetectionStrategy} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {Category, PaymentAccount, RefObject, CostCenter, PaymentAccountObj} from '@app/core/models';

@Component({
  selector: 'do-pre-registration-form',
  templateUrl: './pre-registration-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PreRegistrationFormComponent implements OnInit {

  @Input() formGroup: FormGroup;
  @Input() costCenters1: CostCenter[] = [];
  @Input() costCenters2: CostCenter[] = [];
  @Input() paymentAccountObj: PaymentAccountObj;
  @Input() status: number;

  @Input() set disabled(disabled: boolean) {
    if (this.formGroup) {
      disabled ? this.setRefObjectState('enable') : this.setRefObjectState('disable');
    }
  }

  @Output() onChangeCost1 = new EventEmitter<any>();
  @Output() onChangeCost2 = new EventEmitter<any>();
  @Output() onChangeCategory = new EventEmitter<Category>();
  @Output() onChangeSubCategory = new EventEmitter<Category>();
  @Output() onSelectRefObject = new EventEmitter<RefObject>();
  @Output() onSelectPaymentMethod = new EventEmitter<PaymentAccount>();
  @Output() onFocusOut = new EventEmitter();

  setValue(key, value) {
    this.formGroup.patchValue({[key]: value});
  }

  constructor() {
  }

  ngOnInit() {
  }

  onSelectPaymentAccount(account) {
    this.onSelectPaymentMethod.emit(account);
  }

  selectRefObject(refObject) {
    if (refObject) {
      this.onSelectRefObject.emit(refObject);
    }
  }

  setRefObjectState(state) {
    // setTimeout is used, because the validation of reactive forms occurs synchronously
    setTimeout(() => this.formGroup.controls.refObjectId[state](), 40);
  }

  changePaid(paidValue) {
    this.setValue('paid', paidValue);
    if (!paidValue) {
      this.clearPaymentIds();
    }
  }

  clearPaymentIds() {
    this.setValue('paymentAccountId', null);
    this.setValue('paymentAccountType', null);
  }

  focusOutPaidCheckbox() {
    if (!this.formGroup.controls.paid.value) {
      this.onFocusOut.emit();
    }
  }

}
