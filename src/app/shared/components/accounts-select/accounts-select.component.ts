import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { Account } from '@app/core/models';
import { FormBuilder, FormGroup, FormControl, FormGroupDirective, NgForm } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';

@Component({
  selector: 'do-accounts-select',
  templateUrl: './accounts-select.component.html',
  styleUrls: ['./accounts-select.component.scss']
})
export class AccountsSelectComponent implements OnInit, OnChanges {

  _accounts: Account[] = [];
  _initAccounts: Account[] = [];
  _formGroup: FormGroup;
  errorMatcher: ErrorStateMatcher = null;

  filteredOptions: Account[] = [];

  @Input() set accounts(accounts: Account[]) {
    this._accounts = accounts;
    this.filteredOptions = accounts;
    this._initAccounts = accounts;
    if (accounts) {
      this.detectSelectedAccount();
      this.filter();
    }
  }

  searchString: string | Account = '';

  @Input() set selectedAccountId(id: number) {
    if (id && this.selectedAccountId !== id) {
      // setTimeout is used for fix two ways data binding error: "Expression has changed after it was checked..."
      setTimeout(() => this.selectAccountById(id), 10);
    }
  }
  get selectedAccountId() {
    return this._formGroup.controls[this.fieldName].value;
  }

  @Input() isLoading: boolean;
  @Input() filterAccountId: number;
  @Input() disabled: boolean;
  @Input() fieldName: string;
  @Input() label: string;
  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;
      this._formGroup.valueChanges
        .subscribe(value => {
          const fieldValue = value[this.fieldName];

          if (!fieldValue) {
            this.searchString = '';
          } else {
            const account = (this._accounts || []).find(acc => acc.id === fieldValue);
            if (account && this.searchString !== account.name) {
              this.searchString = account;
              this.selectAccountById(account.id, false);
              this.filter();
            }
          }
      });
      this.detectSelectedAccount();
    }
  }

  @Output() onSelect = new EventEmitter<Account>();


  constructor(
    private fb: FormBuilder
  ) {
    this._formGroup = this.fb.group({
      [this.fieldName]: null
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes.filterAccountId && changes.filterAccountId.currentValue) {
      const filterAccountId = changes.filterAccountId.currentValue;
      if (this._accounts && this._accounts.length) {
        this._accounts = this._accounts.filter(item => item.id !== filterAccountId);
        this.filteredOptions = this.filteredOptions.filter(item => item.id !== filterAccountId);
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
      this.selectAccountById(account.id, false);
      this.setAccountName(account);
      this.onSelect.emit(account);
    }
  }

  displayFn(account: Account): string {
    return account ? account.name : null;
  }

  filter() {
    if (typeof this.searchString === 'string') {
      const filterValue = this.searchString.toLowerCase();

      this.filteredOptions = this._accounts.filter(option =>
        (option.name || '').toLowerCase().includes(filterValue)
        || (option.accountNumber + '').toLowerCase().includes(filterValue));
      this.clearValue(this.searchString);
    } else {
      this.filteredOptions = [this.searchString];
    }
  }

  clearValue(value: string) {
    if (!value.length) {
      this._formGroup.patchValue({ [this.fieldName]: null });
    }
  }

  private getErrorMatcher() {
    const isErrorState = (localControl: FormControl | null, form: FormGroupDirective | NgForm | null): boolean  => {
      const isSubmitted = form && form.submitted;

      const formControl = this._formGroup && this._formGroup.controls[this.fieldName];
      const control = formControl ? formControl : localControl;

      return !!(control && control.invalid && (localControl.dirty || localControl.touched || isSubmitted));
    };

    return { isErrorState };
  }

  private detectSelectedAccount() {
    const val = this._formGroup.getRawValue();
    const accountNumber = val[this.fieldName];

    if (accountNumber) {
      const selectedAccount = this._accounts.find(acc => acc.id === accountNumber);
      if (selectedAccount) {
        this.searchString = selectedAccount;
        this.setAccountName(selectedAccount);
        this.onSelect.emit(selectedAccount);
      }
    }
  }

  private selectAccountById(id: number, emit = true) {
    const selectedAccount = this._accounts.find(acc => acc.id === id);
    const val = this._formGroup.getRawValue();

    if (val[this.fieldName] !== id) {
      this._formGroup.patchValue({ [this.fieldName]: id });
      const field = this._formGroup.get(this.fieldName);
      if (field) {
        field.markAsDirty();
      }
    }

    if (selectedAccount && emit) {
      this.searchString = selectedAccount;
      this.onSelect.emit(selectedAccount);
    }
  }

  setAccountName(account) {
    // setTimeout is used for fix two ways data binding error: "Expression has changed after it was checked..."
    setTimeout(() => this._formGroup.patchValue({kontoName: account.name}), 0);
  }
}
