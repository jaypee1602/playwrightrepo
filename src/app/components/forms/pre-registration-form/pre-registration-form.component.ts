import { FormService } from '@app/core/services';
import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy, OnDestroy } from '@angular/core';
import {
  Category,
  RefObject,
  CostCenter,
  PaymentAccountObj,
  InfoUnitStatus,
  InformationUnit,
  BankAccount,
  CashBook,
} from '@app/core/models';
import Debounce from 'debounce-decorator';
import { FormChangeDetectorBase } from '@app/shared/abstracts/form-change-detection-base.abstract';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'do-pre-registration-form',
  templateUrl: './pre-registration-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PreRegistrationFormComponent
  extends FormChangeDetectorBase<InformationUnit>
  implements OnDestroy
{
  refObjectIdFromAccount: number;

  infoUnitStatus = InfoUnitStatus;

  _costCenters1 = [];

  _costCenters2 = [];

  @Input() set costCenters1(costCenters1: CostCenter[]) {
    this._costCenters1 = costCenters1;
    if (!costCenters1?.length) {
      this.setValue('costCenter1Id', null);
    }
  }

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  get costCenters1() {
    return this._costCenters1;
  }

  @Input() set costCenters2(costCenters2: CostCenter[]) {
    this._costCenters2 = costCenters2;
    if (!costCenters2?.length) {
      this.setValue('costCenter2Id', null);
    }
  }

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  get costCenters2() {
    return this._costCenters2;
  }

  private _paymentAccountObj: PaymentAccountObj;

  @Input()
  get paymentAccountObj(): PaymentAccountObj {
    return this._paymentAccountObj;
  }

  set paymentAccountObj(value: PaymentAccountObj) {
    this._paymentAccountObj = value;
    this.formGroup.patchValue(value);
    this.storeFormHash();
  }

  @Input()
  set isImportantDocument(value: boolean) {
    this.handleSetIsImportantState(value);
  }

  @Input()
  set infoUnit(value: InformationUnit) {
    // calling the base class entry point method
    this.setInitialValue(value);
  }

  @Output() cost1Change = new EventEmitter<CostCenter>();

  @Output() cost2Change = new EventEmitter<CostCenter>();

  @Output() categoryChange = new EventEmitter<Category>();

  @Output() subCategoryChange = new EventEmitter<Category>();

  @Output() selectRefObject = new EventEmitter<RefObject>();

  @Output() selectPaymentMethod = new EventEmitter<BankAccount | CashBook>();

  @Output() changes = new EventEmitter();

  @Output() focusOut = new EventEmitter();

  // abstract methods of the base class //
  createInitialForm(): FormGroup {
    return this.formService.getBlankForm100();
  }

  setFormValue(iu: InformationUnit): void {
    this.formGroup.patchValue(iu);
  }
  // --------------------------------- //

  protected afterChanges(value: InformationUnit): void {
    this.changes.emit(value);
  }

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

  onSelectPaymentAccount(account: BankAccount | CashBook): void {
    this.setRefObjectId(account);
    this.selectPaymentMethod.emit(account);
  }

  setRefObjectId(account: BankAccount | CashBook): void {
    const refObjectIdControl = this.formGroup.controls.refObjectId;
    if (!refObjectIdControl.value && account) {
      refObjectIdControl.patchValue(account.refObjectId);
      this.refObjectIdFromAccount = account.refObjectId; // used for emitting refObject values
    }
  }

  onSelectRefObject(refObject: RefObject): void {
    if (refObject) {
      this.selectRefObject.emit(refObject);
    }
  }

  changePaid(paidValue: boolean): void {
    this.setValue('paid', paidValue);
    if (!paidValue) {
      this.clearPaymentIds();
    }
  }

  clearPaymentIds(): void {
    this.setValue('paymentAccountId', null);
    this.setValue('paymentAccountType', null);
  }

  focusOutPaidCheckbox(): void {
    if (!this.formGroup.controls.paid.value) {
      this.focusOut.emit();
    }
  }

  constructor(public formService: FormService) {
    super(formService);
  }

  ngOnDestroy(): void {
    this.destroy();
  }
}
