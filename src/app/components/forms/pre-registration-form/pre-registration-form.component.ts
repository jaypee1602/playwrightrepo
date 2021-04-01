import {
  Component,
  EventEmitter,
  Input,
  Output,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
} from '@angular/core';
import { FormGroup } from '@angular/forms';
import {
  Category,
  PaymentAccount,
  RefObject,
  CostCenter,
  PaymentAccountObj,
  InfoUnitStatus,
} from '@app/core/models';
import Debounce from 'debounce-decorator';

@Component({
  selector: 'do-pre-registration-form',
  templateUrl: './pre-registration-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PreRegistrationFormComponent {
  refObjectIdFromAccount: number;

  infoUnitStatus = InfoUnitStatus;

  @Input() formGroup: FormGroup;

  @Input() costCenters1: CostCenter[] = [];

  @Input() costCenters2: CostCenter[] = [];

  @Input() paymentAccountObj: PaymentAccountObj;

  @Input() status: number;

  @Input()
  set isImportantDocument(value: boolean) {
    this.handleSetIsImportantState(value);
  }

  @Output() onChangeCost1 = new EventEmitter<any>();

  @Output() onChangeCost2 = new EventEmitter<any>();

  @Output() onChangeCategory = new EventEmitter<Category>();

  @Output() onChangeSubCategory = new EventEmitter<Category>();

  @Output() onSelectRefObject = new EventEmitter<RefObject>();

  @Output() onSelectPaymentMethod = new EventEmitter<PaymentAccount>();

  @Output() onFocusOut = new EventEmitter();

  @Debounce(5)
  private handleSetIsImportantState(isImportantDocument) {
    if (isImportantDocument) {
      this.formGroup.controls.paid.disable();
      this.formGroup.controls.relevantForTaxes.disable();
    } else {
      this.formGroup.controls.paid.enable();
      this.formGroup.controls.relevantForTaxes.enable();
    }
  }

  setValue(key, value) {
    this.formGroup.patchValue({ [key]: value });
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

  constructor(private changeDetectorRef: ChangeDetectorRef) {}
}
