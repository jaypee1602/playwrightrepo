import { FocusMonitor } from '@angular/cdk/a11y';
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ElementRef,
  Optional,
  Self,
  ViewChild,
} from '@angular/core';
import { Account, AccountsGroup, NodeTypeIds, TaxAccountType } from '@app/shared/models';
import { FormBuilder, FormGroup, NgControl } from '@angular/forms';
import { AccountService } from '@app/shared/services/local';
import { FloatLabelType, MatFormFieldAppearance } from '@angular/material/form-field';
import { CdkVirtualScrollViewport } from '@angular/cdk/scrolling';
import { BehaviorSubject, Observable } from 'rxjs';
import { CustomFormControlBaseClassComponentFactory } from '../../abstracts/custom-form-control-base-class.factory';

const selector = 'do-accounts-select';

const CustomFormControlBaseClassComponent = CustomFormControlBaseClassComponentFactory<number>({
  selector,
  valueTransformer: (val) => Number(val),
});

@Component({
  selector,
  templateUrl: './accounts-select.component.html',
  styleUrls: ['./accounts-select.component.scss'],
})
export class AccountsSelectComponent
  extends CustomFormControlBaseClassComponent
  implements OnInit, OnChanges
{
  _accounts: Account[] = [];

  _initAccounts: Account[] = [];

  _formGroup: FormGroup;

  _selectedAccount: Account;

  searchString: string | Account = '';

  filteredOptionsSubject$: BehaviorSubject<Account[]> = new BehaviorSubject<Account[]>([]);

  filteredOptions$: Observable<Account[]> = this.filteredOptionsSubject$.asObservable();

  groupedAccountsSubject$: BehaviorSubject<AccountsGroup[]> = new BehaviorSubject<AccountsGroup[]>([]);

  groupedAccounts$: Observable<AccountsGroup[]> = this.groupedAccountsSubject$.asObservable();

  areAccountsGrouped = false;

  refObjectType: string;

  scrollViewportHeight: string;

  @Input() refObjId: number;

  @Input() set accounts(accounts: Account[]) {
    this._accounts = accounts;
    this.filteredOptionsSubject$.next(accounts);
    this._initAccounts = accounts;

    if (accounts) {
      this.detectSelectedAccount();
      this.filter();
    }
  }

  @Input() isLoading: boolean;

  @Input() isDisabled: boolean;

  @Input() filterAccountId: number;

  @Input() formControlName = 'account';

  @Input() label: string;

  @Input() floatLabel: FloatLabelType;

  @Input() appearance: MatFormFieldAppearance = 'outline';

  @Input() taxTypes: { taxRate: string; vatType: string };

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;
      this._formGroup.controls[this.formControlName].valueChanges.subscribe((value) => {
        // timeout is required because the disabled state is updated after value change is triggered
        setTimeout(() => {
          if (value) value = value.toString();

          if (!value && !this.disabled) {
            this.resetFilteredOptions();
            this.searchString = '';
            this.calculateScrollHeight();
          } else {
            const account = this._accounts?.find((acc) => acc.id === value);
            if (account && this.searchString !== account && this.searchString !== account.name) {
              this.searchString = account;
              this.selectAccountById(account.id, false);
              this.filter();
            }
          }
        });
      });
      this.detectSelectedAccount();
    }
  }

  @Input() set groupAccountsByRefObjectType(refObjectType: string) {
    this.refObjectType = refObjectType;
    if (refObjectType) {
      this.areAccountsGrouped = true;
      this.filteredOptions$.subscribe((accounts) => {
        if (accounts) {
          this.groupedAccountsSubject$.next(this.accountService.groupAccounts(refObjectType, accounts));
        }
      });
    }
  }

  @Output() selectAccount = new EventEmitter<Account>();

  @Output() accountInputClicked = new EventEmitter<boolean>();

  @ViewChild(CdkVirtualScrollViewport) cdkVirtualScrollViewport: CdkVirtualScrollViewport;

  // for usage without form control
  set value(value: number) {
    this._value = value;
    this.selectAccountById(this._value.toString());
    this.onChanged(this._value);
    this.onTouched();
    this.stateChanges.next();
  }

  get empty(): boolean {
    return this.value === null || isNaN(this.value);
  }

  constructor(
    protected _focusMonitor: FocusMonitor,
    protected _elementRef: ElementRef<HTMLElement>,
    @Optional() @Self() public ngControl: NgControl,
    private fb: FormBuilder,
    private accountService: AccountService,
  ) {
    super(_focusMonitor, _elementRef, ngControl);
    this._formGroup = this.fb.group({
      [this.formControlName]: null,
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes?.filterAccountId?.currentValue) {
      const filterAccountId = changes.filterAccountId.currentValue;
      if (this._accounts?.length) {
        this._accounts = this._accounts.filter((item) => item.id !== filterAccountId);
        if (this.filteredOptionsSubject$) {
          this.filteredOptionsSubject$.next(
            this.filteredOptionsSubject$.value.filter((item) => item.id !== filterAccountId),
          );
        }
      }
    } else {
      this._accounts = this._initAccounts;
      if (this.filteredOptionsSubject$) {
        this.filteredOptionsSubject$.next(this._initAccounts);
      }
    }
    if (changes.taxTypes?.previousValue !== changes.taxTypes?.currentValue && this.taxTypes != null) {
      this.applyTaxTypeFilter(changes.taxTypes.currentValue);
    }
  }

  ngOnInit(): void {
    this.errorMatcher = this.getErrorMatcher();
  }

  private applyTaxTypeFilter(taxTypes: { taxRate: string; vatType: string }): void {
    const accounts = this._initAccounts;
    let filteredAccounts: Account[];

    const canUseVAT = !(
      taxTypes.taxRate === TaxAccountType.I_NONE ||
      taxTypes.taxRate === TaxAccountType.O0 ||
      taxTypes.taxRate === TaxAccountType.IO ||
      taxTypes.taxRate === TaxAccountType.O_NONE ||
      taxTypes.taxRate === TaxAccountType.O7 ||
      taxTypes.taxRate === TaxAccountType.O19
    );

    if (canUseVAT) {
      filteredAccounts = accounts?.filter(
        (acc) =>
          acc.compatibleTaxScenarios?.possibleTaxTypes?.includes(taxTypes.taxRate) &&
          acc.compatibleTaxScenarios?.possibleVatTypes?.includes(taxTypes.vatType),
      );
    } else {
      filteredAccounts = accounts?.filter((acc) =>
        acc.compatibleTaxScenarios?.possibleTaxTypes?.includes(taxTypes.taxRate),
      );
    }

    if (filteredAccounts) {
      this.filteredOptionsSubject$.next(
        this.refObjectType === NodeTypeIds.RefPerson ? this._initAccounts : filteredAccounts,
      );
      this.groupedAccountsSubject$.next(
        this.accountService.groupAccounts(
          this.refObjectType,
          this.refObjectType === NodeTypeIds.RefPerson ? this._initAccounts : filteredAccounts,
        ),
      );
    }
  }

  onSelectAccount(account: Account): void {
    if (account) {
      this.selectAccountById(account.id);
    }
  }

  onInputClick(): void {
    this.accountInputClicked.emit(true);
  }

  displayFn(account: Account): string {
    return account ? account.number + ' | ' + account.name : null;
  }

  resetFilteredOptions(): void {
    if (this.taxTypes) {
      this.applyTaxTypeFilter(this.taxTypes);
    } else {
      this.filteredOptionsSubject$.next(this._accounts);
    }
  }

  filter(): void {
    this.resetFilteredOptions();

    if (typeof this.searchString === 'string') {
      const filterValue = this.searchString.toLowerCase();
      const availableAccounts = this.filteredOptionsSubject$.value;

      this.filteredOptionsSubject$.next(
        availableAccounts?.filter(
          (option) =>
            (option.name || '').toLowerCase().includes(filterValue) ||
            `${option.number}`.toLowerCase().includes(filterValue),
        ),
      );
      this.clearValue(this.searchString);
    } else {
      this.filteredOptionsSubject$.next([this.searchString]);
    }

    if (this.areAccountsGrouped) {
      this.groupOnFilter(this.searchString, this.filteredOptionsSubject$.value);
    } else {
      this.calculateScrollHeight();
    }
  }

  calculateScrollHeight(): void {
    if (this.filteredOptionsSubject$?.value?.length < 5) {
      this.scrollViewportHeight = `${this.filteredOptionsSubject$.value.length * 48}px`;
    } else {
      this.scrollViewportHeight = '240px';
    }
  }

  openedAutocomplete(): void {
    if (this.cdkVirtualScrollViewport) {
      this.cdkVirtualScrollViewport.checkViewportSize();
    }
  }

  groupOnFilter(searchValue: string | Account, filteredOption: Account[]): void {
    this.groupedAccountsSubject$.next(this.accountService.groupAccounts(this.refObjectType, filteredOption));
    if (searchValue) {
      this.groupedAccountsSubject$.next(
        this.groupedAccountsSubject$.value.map((item) => ({
          ...item,
          $collapsed: false,
        })),
      );
    }
  }

  public resetValueAndAccountFilter(): void {
    this.searchString = '';
    this.selectAccount.emit(null);
    this.filter();
  }

  private clearValue(value: string) {
    if (!value.length) {
      this._formGroup.patchValue({ [this.formControlName]: null });
    }
  }

  private detectSelectedAccount() {
    const val = this._formGroup.getRawValue();
    const accountNumber = val[this.formControlName];

    if (accountNumber) {
      const selectedAccount = this._accounts.find((acc) => acc.id === accountNumber.toString());
      if (selectedAccount) {
        this.searchString = selectedAccount;
        this._selectedAccount = selectedAccount;
        this.selectAccount.emit(selectedAccount);
      } else {
        this.searchString = '';
        this._selectedAccount = selectedAccount;
        this.selectAccount.emit(null);
      }
    }
  }

  private selectAccountById(id: string, emit = true) {
    const selectedAccount = this._accounts.find((acc) => acc.id === id);
    const val = this._formGroup.getRawValue();

    if (val[this.formControlName] !== id) {
      this._formGroup.patchValue({ [this.formControlName]: id });
      const field = this._formGroup.get(this.formControlName);
      if (field) {
        field.markAsDirty();
      }
    }

    if (selectedAccount && emit) {
      this.searchString = selectedAccount;
      this.selectAccount.emit(selectedAccount);
    }
  }

  // this method is required to ensure that the selected account is not lost when the input is blurred
  // and the account is not valid
  blur() {
    const val = this._formGroup.getRawValue();
    const accountNumber = val[this.formControlName] !== null ? val[this.formControlName] : '';
    const accounts = this._accounts.find((acc) => acc.id === accountNumber.toString());
    if (accounts === null || accounts === undefined) {
      if (accountNumber === null || accountNumber === '') {
        this.searchString = '';
        this._selectedAccount = null;
      } else {
        this.searchString = this._selectedAccount;
        this.onSelectAccount(this._selectedAccount);
      }
    } else {
      this.searchString = accounts;
    }
  }
}
