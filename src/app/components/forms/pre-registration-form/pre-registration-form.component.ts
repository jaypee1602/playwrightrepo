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

  @Output() cost1Change = new EventEmitter<any>();

  @Output() cost2Change = new EventEmitter<any>();

  @Output() categoryChange = new EventEmitter<Category>();

  @Output() subCategoryChange = new EventEmitter<Category>();

  @Output() selectRefObject = new EventEmitter<RefObject>();

  @Output() selectPaymentMethod = new EventEmitter<PaymentAccount>();

  @Output() focusOut = new EventEmitter();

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
    this.selectPaymentMethod.emit(account);
  }

  setRefObjectId(account) {
    const refObjectIdControl = this.formGroup.controls.refObjectId;
    if (!refObjectIdControl.value && account) {
      refObjectIdControl.patchValue(account.refObjectId);
      this.refObjectIdFromAccount = account.refObjectId; // used for emitting refObject values
    }
  }

  onSelectRefObject(refObject) {
    if (refObject) {
      this.selectRefObject.emit(refObject);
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
      this.focusOut.emit();
    }
  }

  constructor(private changeDetectorRef: ChangeDetectorRef) {}
}
