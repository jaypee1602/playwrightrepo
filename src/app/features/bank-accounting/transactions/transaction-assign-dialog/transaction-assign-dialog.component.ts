import { Component, Output, EventEmitter, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AccountService, RefObjectService } from '@app/core/services';
import {
  Account,
  TaxAccountGroupType,
  TransactionAssignCreate,
  TransactionAugmented,
} from '@app/core/models';
import { Observable } from 'rxjs';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TAX_ACCOUNT_GROUP_ID_TO_UNDERSCORED_ID } from '@app/constants';

@Component({
  selector: 'do-transaction-assign-dialog',
  templateUrl: './transaction-assign-dialog.component.html',
})
export class TransactionAssignDialogComponent {
  formGroup: FormGroup;

  isLoading$: Observable<boolean>;

  accounts$: Observable<Account[]>;

  refObjectType: string;

  isIdOfReverseChargeTaxAccountGroup: boolean;

  taxAccountGroupType = TaxAccountGroupType;

  @Output() createAssigning = new EventEmitter<TransactionAssignCreate>();

  constructor(
    private accountService: AccountService,
    private fb: FormBuilder,
    private refObjectService: RefObjectService,
    @Inject(MAT_DIALOG_DATA) public transaction: TransactionAugmented,
  ) {
    this.formGroup = fb.group({
      bookingAccountId: [null, Validators.required],
      taxType: [null],
      taxValue: [null],
    });
    this.isLoading$ = accountService.isLoadingBookingAccounts$;
    this.setRefObject(transaction);
  }

  changeTaxRate(tax: number | string): void {
    this.isIdOfReverseChargeTaxAccountGroup = this.accountService.isIdOfReverseChargeTaxAccountGroup(tax);
    if (this.isIdOfReverseChargeTaxAccountGroup) {
      this.formGroup.get('taxValue').patchValue(null);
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
}
