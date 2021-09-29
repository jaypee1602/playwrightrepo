import { Component, Output, EventEmitter, Optional, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { takeWhile } from 'rxjs/operators';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { AccountService, RefObjectService } from '@app/core/services';
import { Account, TaxAccountGroupType, TransactionAssignCreate } from '@app/core/models';
import { Observable } from 'rxjs';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TAX_VALUE_MAP } from '@app/constants';

@UntilDestroy()
@Component({
  selector: 'do-transaction-assign-dialog',
  templateUrl: './transaction-assign-dialog.component.html',
})
export class TransactionAssignDialogComponent {
  formGroup: FormGroup;

  isLoading$: Observable<boolean>;

  accounts: Account[];

  refObjectType: string;

  refObjectId: number;

  isIdOfReverseChargeTaxAccountGroup: boolean;

  taxAccountGroupType = TaxAccountGroupType;

  @Output() createAssigning = new EventEmitter<TransactionAssignCreate>();

  constructor(
    private accountService: AccountService,
    private fb: FormBuilder,
    private refObjectService: RefObjectService,
    @Optional() @Inject(MAT_DIALOG_DATA) public transactionId: number,
  ) {
    this.formGroup = this.fb.group({
      refObjectId: [null, Validators.required],
      bookingAccountId: [{ value: null, disabled: true }, Validators.required],
      taxType: [{ value: null, disabled: true }],
      taxValue: [null],
    });
    this.isLoading$ = accountService.isLoadingBookingAccounts$;
    this.formGroup.valueChanges.pipe(untilDestroyed(this)).subscribe((value) => {
      const { refObjectId } = value;
      this.getBookingAccounts(refObjectId);
      this.refObjectType = this.refObjectService.getRefObjectType(refObjectId);
    });
  }

  private getBookingAccounts(id): void {
    this.accountService
      .getBookingAccounts(id)
      .pipe(
        takeWhile(() => id === this.refObjectId),
        untilDestroyed(this),
      )
      .subscribe(async (accounts) => {
        this.accounts = [...accounts];
      });
  }

  changeTaxRate(tax: number | string): void {
    this.isIdOfReverseChargeTaxAccountGroup = this.accountService.isIdOfReverseChargeTaxAccountGroup(tax);
    if (this.isIdOfReverseChargeTaxAccountGroup) {
      this.formGroup.get('taxValue').patchValue(null);
    }
  }

  onSelectRefObject(refObjectId: number): void {
    this.refObjectId = refObjectId;
    this.enableFields(this.refObjectId);
  }

  enableFields(refObjectId: number): void {
    if (refObjectId) {
      this.formGroup.get('bookingAccountId').enable();
      this.formGroup.get('taxType').enable();
    }
  }

  onSave(): void {
    const { value } = this.formGroup;
    const taxType = TAX_VALUE_MAP[value.taxType];
    this.createAssigning.emit({ ...value, transactionId: this.transactionId, taxType });
  }
}
