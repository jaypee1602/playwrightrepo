import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Account } from '@app/core/models';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'do-accounts-select',
  templateUrl: './accounts-select.component.html',
  styleUrls: ['./accounts-select.component.scss']
})
export class AccountsSelectComponent implements OnInit {

  _accounts: Account[] = [];
  _formGroup: FormGroup;

  filteredOptions: Account[] = [];

  @Input() set accounts(accounts: Account[]) {
    this._accounts = accounts;
    this.filteredOptions = accounts;
    if (accounts) {
      this.detectSelectedAccount();
      this.filter();
    }
  }

  searchString: string | Account = '';

  @Input() set selectedAccountNumber(selectedAccountNumber: number) {
    if (selectedAccountNumber && this.selectedAccontNumber !== selectedAccountNumber) {
      // setTimeout is used for fix two ways data binding error: "Expression has changed after it was checked..."
      setTimeout(() => this.selectAccountByNumber(selectedAccountNumber), 10);
    }
  }
  get selectedAccontNumber() {
    return this._formGroup.controls[this.fieldName].value;
  }

  @Input() isLoading: boolean;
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
            const account = (this._accounts || []).find(acc => acc.accountNumber === fieldValue);
            if (account && this.searchString !== account.name) {
              this.searchString = account;
              this.selectAccountByNumber(account.accountNumber, false);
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

  ngOnInit() { }

  selectAccount(account: Account) {
    if (account) {
      this.selectAccountByNumber(account.accountNumber, false);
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

  private detectSelectedAccount() {
    const val = this._formGroup.getRawValue();
    const accountNumber = val[this.fieldName];

    if (accountNumber) {
      const selectedAccount = this._accounts.find(acc => acc.accountNumber === accountNumber);
      if (selectedAccount) {
        this.searchString = selectedAccount;
        this.setAccountName(selectedAccount);
        this.onSelect.emit(selectedAccount);
      }
    }
  }

  private selectAccountByNumber(accountNumber: number, emit = true) {
    const selectedAccount = this._accounts.find(acc => acc.accountNumber === accountNumber);
    const val = this._formGroup.getRawValue();

    if (val[this.fieldName] !== accountNumber) {
      this._formGroup.patchValue({ [this.fieldName]: accountNumber });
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
