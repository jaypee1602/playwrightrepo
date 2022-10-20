import { Component, Output, EventEmitter, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AccountService, RefObjectService } from '@app/core/services';
import {
  Account,
  PaymentAccountType,
  TaxAccountGroupType,
  TransactionAssignCreate,
  TransactionAugmented,
} from '@app/core/models';
import { Observable } from 'rxjs';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TAX_ACCOUNT_GROUP_ID_TO_UNDERSCORED_ID } from '@app/constants';
import { BookingCalculationService } from '@app/core/services/booking-calculation.service';

@Component({
  selector: 'do-transaction-assign-dialog',
  templateUrl: './transaction-assign-dialog.component.html',
  styleUrls: ['./transaction-assign-dialog.component.scss'],
})
export class TransactionAssignDialogComponent {
  formGroup: FormGroup;

  isLoading$: Observable<boolean>;

  accounts$: Observable<Account[]>;

  refObjectType: string;

  isIdOfIGTaxAccountGroup: boolean;

  isIdOfReverseChargeTaxAccountGroup: boolean;

  taxAccountGroupType = TaxAccountGroupType;

  bankAccountType = PaymentAccountType.BANK_ACCOUNT;

  @Output() createAssigning = new EventEmitter<TransactionAssignCreate>();

  constructor(
    private fb: FormBuilder,
    private accountService: AccountService,
    private refObjectService: RefObjectService,
    private bookingCalculationService: BookingCalculationService,
    @Inject(MAT_DIALOG_DATA) public transaction: TransactionAugmented,
  ) {
    this.formGroup = this.createTransactionAssignDialogForm(this.fb);
    this.isLoading$ = accountService.isLoadingBookingAccounts$;
    this.setRefObject(transaction);
  }

  changeTaxRate(tax: number | string): void {
    this.isIdOfIGTaxAccountGroup = this.accountService.isIdOfIGTaxAccountGroup(tax);
    this.isIdOfReverseChargeTaxAccountGroup = this.accountService.isIdOfReverseChargeTaxAccountGroup(tax);
    this.setUstAmount(tax);
    const account = this.accountService.getTaxAccountGroupById(tax);
    const internalId = account ? account.internalId : 'I_0';
    this.formGroup.controls?.internalTaxId.patchValue(internalId);
    if (this.isIdOfReverseChargeTaxAccountGroup) {
      this.formGroup.controls?.taxValue.patchValue(null);
    }
  }

  setUstAmount(tax: number | string): void {
    const netto = this.transaction?.amount;
    const account = this.accountService.getTaxAccountGroupById(tax);
    if (netto) {
      const ust = this.bookingCalculationService.calculateUst(netto, account?.value);
      this.formGroup.controls?.taxValue.patchValue(ust);
    }
  }

  setRefObject(transaction: TransactionAugmented): void {
    if (transaction) {
      const { refObjectId$ } = transaction;
      this.refObjectType = this.refObjectService.getRefObjectType(refObjectId$);
      this.accounts$ = this.accountService.getBookingAccounts(refObjectId$);
    }
  }

  onSave(): void {
    const { value } = this.formGroup;
    const taxType = TAX_ACCOUNT_GROUP_ID_TO_UNDERSCORED_ID[value.taxType];
    this.createAssigning.emit({
      ...value,
      transactionId: this.transaction?.id,
      refObjectId: this.transaction?.refObjectId$,
      taxType,
    });
  }

  private createTransactionAssignDialogForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      bookingAccountId: [null, Validators.required],
      taxType: [null],
      taxValue: [null],
      internalTaxId: ['I_0'],
    });
  }
}
