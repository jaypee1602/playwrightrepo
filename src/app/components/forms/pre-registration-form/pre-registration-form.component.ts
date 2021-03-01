import {Component, EventEmitter, Input, Output, OnInit, ChangeDetectionStrategy} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {Category, PaymentAccount, RefObject, CostCenter, PaymentAccountObj, InfoUnitStatus} from '@app/core/models';

@Component({
  selector: 'do-pre-registration-form',
  templateUrl: './pre-registration-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PreRegistrationFormComponent implements OnInit {

  refObjectIdFromAccount: number;
  infoUnitStatus = InfoUnitStatus;

  @Input() formGroup: FormGroup;
  @Input() costCenters1: CostCenter[] = [];
  @Input() costCenters2: CostCenter[] = [];
  @Input() paymentAccountObj: PaymentAccountObj;
  @Input() status: number;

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
    this.setRefObjectId(account);
    this.onSelectPaymentMethod.emit(account);
  }

  setRefObjectId(account) {
    const refObjectIdControl = this.formGroup.controls.refObjectId;
    if (!refObjectIdControl.value && account) {
      refObjectIdControl.patchValue(account.refObjectId);
      this.refObjectIdFromAccount = account.refObjectId; // used for emitting refObject values
    }
  }

  selectRefObject(refObject) {
    if (refObject) {
      this.onSelectRefObject.emit(refObject);
    }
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
