import { MatFormFieldControl } from '@angular/material/form-field';
import { FocusMonitor } from '@angular/cdk/a11y';
import { Subject } from 'rxjs';
import { coerceBooleanProperty } from '@angular/cdk/coercion';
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
  OnDestroy,
  HostBinding,
} from '@angular/core';
import { Account, AccountsGroup } from '@app/core/models';
import {
  FormBuilder,
  FormGroup,
  FormControl,
  FormGroupDirective,
  NgForm,
  NgControl,
  ControlValueAccessor,
} from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { AccountService } from '@app/core/services';

@Component({
  selector: 'do-accounts-select',
  templateUrl: './accounts-select.component.html',
  styleUrls: ['./accounts-select.component.scss'],
})
export class AccountsSelectComponent
  implements
    ControlValueAccessor,
    MatFormFieldControl<number>,
    OnDestroy,
    OnInit,
    OnChanges {
  static nextId = 0;

  @HostBinding() id = `accounts-select-${AccountsSelectComponent.nextId}`;

  _accounts: Account[] = [];

  _initAccounts: Account[] = [];

  _formGroup: FormGroup;

  private _value: number;

  private _placeholder: string;

  private _required = null;

  errorMatcher: ErrorStateMatcher = null;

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

  @Input() formControlName: string;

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

  // FormFieldControl fields
  focused = false;

  disabled: boolean;

  errorState = false;

  stateChanges = new Subject<void>();

  describedBy = '';

  controlType = 'accounts-select';

  onTouched: () => void = () => {};

  onChanged: (_: any) => void = (_: any) => {};

  // FormFieldControl input fields
  @Input()
  get value(): number {
    return Number(this._value);
  }

  set value(value: number) {
    this._value = value;
    this.selectAccountById(value);
    this.onChanged(Number(value));
    this.onTouched();
    this.stateChanges.next();
  }

  get required(): boolean {
    return this._required;
  }

  set required(value: boolean) {
    this._required = coerceBooleanProperty(value);
    this.stateChanges.next();
  }

  @Input()
  get placeholder() {
    return this._placeholder;
  }

  set placeholder(plh) {
    this._placeholder = plh;
    this.stateChanges.next();
  }

  // FormFieldControl getters fields
  get empty() {
    return this._value === null || isNaN(this.value);
  }

  get shouldLabelFloat() {
    return this.focused || !this.empty;
  }

  // FormFieldControl methods
  writeValue(val) {
    this._value = val;
  }

  setDisabledState(isDisabled: boolean) {
    this.disabled = isDisabled;
  }

  setDescribedByIds(ids: string[]) {
    this.describedBy = ids.join(' ');
  }

  onContainerClick(event: MouseEvent) {
    if ((event.target as Element).tagName.toLowerCase() !== 'input') {
      this._elementRef.nativeElement.querySelector('input')?.focus();
    }
  }

  // Value accessor methods
  registerOnChange(fn: any) {
    this.onChanged = fn;
  }

  registerOnTouched(fn: any) {
    this.onTouched = fn;
  }

  constructor(
    private _focusMonitor: FocusMonitor,
    private _elementRef: ElementRef<HTMLElement>,
    @Optional() @Self() public ngControl: NgControl,
    private fb: FormBuilder,
    private accountService: AccountService,
  ) {
    AccountsSelectComponent.nextId += 1;
    this._formGroup = this.fb.group({
      [this.formControlName]: null,
    });
    _focusMonitor.monitor(_elementRef, true).subscribe((origin) => {
      this.focused = !!origin;
      this.stateChanges.next();
      if (!origin && !this._value && this._value !== 0) {
        this._value = null;
      }
    });

    if (this.ngControl != null) {
      this.ngControl.valueAccessor = this;
    }

    this.errorMatcher = this.getErrorMatcher();
  }

  ngOnDestroy() {
    this.stateChanges.complete();
    this._focusMonitor.stopMonitoring(this._elementRef);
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

  private getErrorMatcher() {
    return {
      isErrorState: (
        localControl: FormControl | null,
        form: FormGroupDirective | NgForm | null,
      ): boolean => {
        const control = this.ngControl?.control
          ? this.ngControl.control
          : localControl;

        return !!(
          control?.invalid &&
          (control.dirty || control.touched || form?.submitted)
        );
      },
    };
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
