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
} from '@angular/core';
import { Account, AccountsGroup } from '@app/core/models';
import { FormBuilder, FormGroup, NgControl } from '@angular/forms';
import { AccountService } from '@app/core/services';
import { CustomFormControlBaseClassFactory } from '../../abstracts/custom-form-control-base-class.factory';

const CustomFormControlBaseClass = CustomFormControlBaseClassFactory<number>({
  controlType: 'accounts-select',
  valueTransformer: (val: any) => Number(val),
});

@Component({
  selector: 'do-accounts-select',
  templateUrl: './accounts-select.component.html',
  styleUrls: ['./accounts-select.component.scss'],
})
export class AccountsSelectComponent
  extends CustomFormControlBaseClass
  implements OnInit, OnChanges {
  _accounts: Account[] = [];

  _initAccounts: Account[] = [];

  _formGroup: FormGroup;

  searchString: string | Account = '';

  filteredOptions: Account[] = [];

  groupedAccounts: AccountsGroup[] = [];

  areAccountsGrouped = false;

  refObjectType: string;

  @Input() set accounts(accounts: Account[]) {
    this._accounts = accounts;
    this.filteredOptions = accounts;
    this._initAccounts = accounts;

    if (accounts) {
      this.detectSelectedAccount();
      this.filter();
    }
  }

  @Input() isLoading: boolean;

  @Input() filterAccountId: number;

  @Input() formControlName = 'account';

  @Input() label: string;

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;
      this._formGroup.valueChanges.subscribe((value) => {
        const fieldValue = value[this.formControlName];
        // timeout is required because the disabled state is updated after value change is triggered
        setTimeout(() => {
          if (!fieldValue && !this.disabled) {
            this.searchString = '';
          } else {
            const account = this._accounts?.find(
              (acc) => acc.id === fieldValue,
            );
            if (
              account &&
              this.searchString !== account &&
              this.searchString !== account.name
            ) {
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
      setTimeout(() => {
        this.groupedAccounts = this.accountService.groupAccounts(
          refObjectType,
          this.filteredOptions,
        );
      }, 0);
    }
  }

  @Output() onSelect = new EventEmitter<Account>();

  // for usage without form control
  set value(value: number) {
    this._value = Number(value);
    this.selectAccountById(this._value);
    this.onChanged(this._value);
    this.onTouched();
    this.stateChanges.next();
  }

  get empty() {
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

  ngOnChanges(changes: SimpleChanges) {
    if (changes.filterAccountId && changes.filterAccountId.currentValue) {
      const filterAccountId = changes.filterAccountId.currentValue;
      if (this._accounts && this._accounts.length) {
        this._accounts = this._accounts.filter(
          (item) => item.id !== filterAccountId,
        );
        this.filteredOptions = this.filteredOptions.filter(
          (item) => item.id !== filterAccountId,
        );
      }
    } else {
      this._accounts = this._initAccounts;
      this.filteredOptions = this._initAccounts;
    }
  }

  ngOnInit() {
    this.errorMatcher = this.getErrorMatcher();
  }

  selectAccount(account: Account) {
    if (account) {
      this.selectAccountById(account.id);
      this.setAccountName(account);
    }
  }

  displayFn(account: Account): string {
    return account ? account.name : null;
  }

  filter() {
    if (typeof this.searchString === 'string') {
      const filterValue = this.searchString.toLowerCase();

      this.filteredOptions = this._accounts.filter(
        (option) =>
          (option.name || '').toLowerCase().includes(filterValue) ||
          `${option.accountNumber}`.toLowerCase().includes(filterValue),
      );
      this.clearValue(this.searchString);
    } else {
      this.filteredOptions = [this.searchString];
    }
    if (this.areAccountsGrouped) {
      this.groupOnFilter(this.searchString, this.filteredOptions);
    }
  }

  groupOnFilter(searchValue, filteredOption) {
    this.groupedAccounts = this.accountService.groupAccounts(
      this.refObjectType,
      filteredOption,
    );
    if (searchValue) {
      this.groupedAccounts = this.groupedAccounts.map((item) => ({
        ...item,
        $collapsed: false,
      }));
    }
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
      const selectedAccount = this._accounts.find(
        (acc) => acc.id === accountNumber,
      );
      if (selectedAccount) {
        this.searchString = selectedAccount;
        this.setAccountName(selectedAccount);
        this.onSelect.emit(selectedAccount);
      }
    }
  }

  private selectAccountById(id: number, emit = true) {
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
      this.onSelect.emit(selectedAccount);
    }
  }

  private setAccountName(account) {
    // setTimeout is used for fix two ways data binding error: "Expression has changed after it was checked..."
    setTimeout(
      () => this._formGroup.patchValue({ kontoName: account.name }),
      0,
    );
  }
}
