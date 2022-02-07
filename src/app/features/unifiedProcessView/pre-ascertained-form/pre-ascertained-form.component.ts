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
  selector: 'do-pre-ascertained-form',
  templateUrl: './pre-ascertained-form.component.html',
  styleUrls: ['./pre-ascertained-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PreAscertainedFormComponent
  extends FormChangeDetectorBase<InformationUnit>
  implements OnDestroy
{
  private _costCenters1 = [];

  private _costCenters2 = [];

  readonly infoUnitStatus = InfoUnitStatus;

  private _paymentAccountObj: PaymentAccountObj;

  refObjectIdFromAccount: number;

  @Input() set infoUnit(infoUnit: InformationUnit) {
    // calling the base class entry point method
    this.setInitialValue(infoUnit);
  }

  @Input() set paymentAccountObj(value: PaymentAccountObj) {
    this._paymentAccountObj = value;
    this.formGroup.patchValue(value);
    this.storeFormHash();
  }

  get paymentAccountObj(): PaymentAccountObj {
    return this._paymentAccountObj;
  }

  @Input() set isImportantDocument(value: boolean) {
    this.handleSetIsImportantState(value);
  }

  @Input() set costCenters1(costCenters1: CostCenter[]) {
    this._costCenters1 = costCenters1;
    if (!costCenters1?.length) {
      this.setValue('costCenter1Id', null);
    }
  }

  get costCenters1(): CostCenter[] {
    return this._costCenters1;
  }

  @Input() set costCenters2(costCenters2: CostCenter[]) {
    this._costCenters2 = costCenters2;
    if (!costCenters2?.length) {
      this.setValue('costCenter2Id', null);
    }
  }

  get costCenters2(): CostCenter[] {
    return this._costCenters2;
  }

  @Output() cost1Change = new EventEmitter<CostCenter>();

  @Output() cost2Change = new EventEmitter<CostCenter>();

  @Output() categoryChange = new EventEmitter<Category>();

  @Output() subCategoryChange = new EventEmitter<Category>();

  @Output() selectRefObject = new EventEmitter<RefObject>();

  @Output() changes = new EventEmitter();

  @Output() focusOut = new EventEmitter();

  constructor(public formService: FormService) {
    super(formService);
  }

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
    this.formGroup.patchValue({
      paymentAccountId: account ? account.id : null,
      paymentAccountType: account ? account.accountType : null,
    });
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
      this.clearPaymentValues();
    }
  }

  clearPaymentValues(): void {
    this.setValue('paymentAccountId', null);
    this.setValue('paymentAccountType', null);
  }

  ngOnDestroy(): void {
    this.destroy();
  }
}
