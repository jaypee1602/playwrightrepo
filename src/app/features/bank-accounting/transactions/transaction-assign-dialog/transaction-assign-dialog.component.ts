import { Component, Output, EventEmitter, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AccountService, FormService, RefObjectService } from '@app/core/services';
import {
  Account,
  NodeTypeIds,
  PaymentAccountType,
  TaxAccountGroupType,
  TransactionAssignCreate,
  TransactionAugmented,
} from '@app/core/models';
import { Observable } from 'rxjs';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { BookingCalculationService } from '@app/core/services/booking-calculation.service';
import { TranslateService } from '@ngx-translate/core';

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

  isRefObjectTypePerson = false;

  public quotaPerYearList = [
    {
      name: '0%',
      value: 'VAT_0',
    },
    {
      name: '100%',
      value: 'VAT_100',
    },
    {
      name: this.translateService.instant('labels.custom'),
      value: 'QUOTA',
    },
  ];

  public taxPercentageAmount?: number = null;

  @Output() createAssigning = new EventEmitter<TransactionAssignCreate>();

  constructor(
    private formService: FormService,
    private translateService: TranslateService,
    private fb: FormBuilder,
    private accountService: AccountService,
    private refObjectService: RefObjectService,
    private bookingCalculationService: BookingCalculationService,
    @Inject(MAT_DIALOG_DATA) public transaction: TransactionAugmented,
  ) {
    this.setRefObject(transaction);
    this.formGroup = this.createTransactionAssignDialogForm(this.fb);
    this.isLoading$ = accountService.isLoadingBookingAccounts$;
    this.setTaxPercentageAmount();
  }

  changeTaxRate(tax: number | string): void {
    this.isIdOfIGTaxAccountGroup = this.accountService.isIdOfIGTaxAccountGroup(tax);
    this.isIdOfReverseChargeTaxAccountGroup = this.accountService.isIdOfReverseChargeTaxAccountGroup(tax);
  }

  setRefObject(transaction: TransactionAugmented): void {
    if (transaction) {
      const { refObjectId$ } = transaction;
      this.refObjectType = this.refObjectService.getRefObjectType(refObjectId$);
      this.isRefObjectTypePerson = this.refObjectType && this.refObjectType === NodeTypeIds.RefPerson;
      this.accounts$ = this.accountService.getBookingAccounts(refObjectId$);
    }
  }

  setTaxGroup(transaction: TransactionAugmented) {
    if (transaction.amount > 0) {
      return this.taxAccountGroupType.ALL;
    }
    return this.taxAccountGroupType.OUTGOING;
  }

  onSave(): void {
    const { value } = this.formGroup;
    const taxType = this.formGroup.get('taxType').value;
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
      taxType: [this.transaction.amount > 0 ? 'I_0' : 'O_0'],
      vatType: [this.isRefObjectTypePerson ? null : 'VAT_100'],
    });
  }

  private setTaxPercentageAmount(): void {
    const preliminaryVatReturnDate = {
      year: new Date(this.transaction?.valueDate).getFullYear().toString(),
      month: (new Date(this.transaction?.valueDate).getMonth() + 1).toString().padStart(2, '0'),
    };
    this.taxPercentageAmount = this.formService.getCurrentTaxQuotaByPreliminaryObject(
      this.transaction?.refObjectId$,
      preliminaryVatReturnDate,
    );
  }
}
