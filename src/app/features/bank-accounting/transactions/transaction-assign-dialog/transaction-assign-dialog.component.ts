import { Component, Output, EventEmitter, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AccountService, FormService, RefObjectService } from '@app/shared/services/local';
import {
  Account,
  NodeTypeIds,
  PaymentAccountType,
  TaxAccountGroupType,
  TaxAccountType,
  TransactionAssignCreate,
} from '@app/shared/models';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { BookingAccountService } from '@app/shared/services/graphql/booking-accounts.graphql.service';
import { BehaviorSubject, Observable } from 'rxjs';
import { BankTransaction } from '@app/shared/grapql/graphql-types';

@Component({
  selector: 'do-transaction-assign-dialog',
  templateUrl: './transaction-assign-dialog.component.html',
  styleUrls: ['./transaction-assign-dialog.component.scss'],
})
export class TransactionAssignDialogComponent implements OnInit {
  formGroup: FormGroup;

  isLoading$: Observable<boolean>;

  accounts: Account[];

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

  public canUseVAT: boolean = false;

  public taxPercentageAmount?: number = null;

  private taxTypesSubject: BehaviorSubject<{ taxRate: string | TaxAccountType; vatType: string | null }> =
    new BehaviorSubject({
      taxRate: null,
      vatType: null,
    });

  public taxTypesSubject$: Observable<{ taxRate: string | TaxAccountType; vatType: string }> =
    this.taxTypesSubject.asObservable();

  @Output() createAssigning = new EventEmitter<TransactionAssignCreate>();

  constructor(
    private formService: FormService,
    private translateService: TranslateService,
    private fb: FormBuilder,
    private accountService: AccountService,
    private bookingAccountService: BookingAccountService,
    private refObjectService: RefObjectService,
    @Inject(MAT_DIALOG_DATA) public transaction: BankTransaction,
  ) {
    this.setRefObject(transaction);
    this.formGroup = this.createTransactionAssignDialogForm(this.fb);
    this.isLoading$ = accountService.isLoadingBookingAccounts$;
    this.setTaxPercentageAmount();
  }

  ngOnInit(): void {
    const defaultTaxType = this.formGroup.get('taxType').value;
    this.changeTaxRate(defaultTaxType);
  }

  changeTaxRate(tax: string): void {
    const vatType = this.formGroup.get('vatType').value ?? 'VAT_100';
    this.isIdOfIGTaxAccountGroup = this.accountService.isIdOfIGTaxAccountGroup(tax);
    this.isIdOfReverseChargeTaxAccountGroup = this.accountService.isIdOfReverseChargeTaxAccountGroup(tax);
    this.canUseVAT = !(
      tax === TaxAccountType.I_NONE ||
      tax === TaxAccountType.O0 ||
      tax === TaxAccountType.IO ||
      tax === TaxAccountType.O_NONE ||
      tax === TaxAccountType.O7 ||
      tax === TaxAccountType.O19
    );

    this.taxTypesSubject.next({
      taxRate: tax,
      vatType: this.canUseVAT ? vatType : null,
    });
    if (this.canUseVAT) {
      this.formGroup.get('vatType').setValue(vatType);
    }
  }

  setRefObject(transaction: BankTransaction): void {
    if (transaction) {
      const { refObjectId$ } = transaction;
      this.refObjectType = this.refObjectService.getRefObjectType(refObjectId$);
      this.isRefObjectTypePerson = this.refObjectType && this.refObjectType === NodeTypeIds.RefPerson;
      this.bookingAccountService.getAccountsForUnit(refObjectId$).subscribe((accounts) => {
        this.accounts = accounts;
      });
    }
  }

  getTaxGroup(transaction: BankTransaction) {
    if (transaction.amount < 0) {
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
    const defaultTaxAccountType =
      this.getTaxGroup(this.transaction) === TaxAccountGroupType.ALL
        ? TaxAccountType.I_NONE
        : TaxAccountType.O_NONE;

    return formBuilder.group({
      bookingAccountId: [null, Validators.required],
      taxType: defaultTaxAccountType,
      vatType: null,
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
