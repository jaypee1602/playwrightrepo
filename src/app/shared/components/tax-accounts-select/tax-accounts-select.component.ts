import { Component, ElementRef, EventEmitter, Input, Optional, Output, Self } from '@angular/core';
import { CustomFormControlBaseClassComponentFactory } from '@app/shared/abstracts/custom-form-control-base-class.factory';
import { FocusMonitor } from '@angular/cdk/a11y';
import { FormGroup, NgControl } from '@angular/forms';
import { AccountService } from '@app/shared/services/local';
import { NodeTypeIds, TaxAccountGroupType, TaxAccountType } from '@app/shared/models';

const selector = 'do-tax-accounts-select';

const CustomFormControlBaseClassComponent = CustomFormControlBaseClassComponentFactory<string | number>({
  selector,
  valueTransformer: (val) => val,
});

@Component({
  selector,
  templateUrl: './tax-accounts-select.component.html',
})
export class TaxAccountsSelectComponent extends CustomFormControlBaseClassComponent {
  taxAccounts = [];

  _refObjectType: NodeTypeIds;

  _taxGroupType: TaxAccountGroupType = TaxAccountGroupType.INCOMING;

  _formGroup: FormGroup;

  baseTaxAccount: TaxAccountType;

  @Input() label = '';

  @Input() formControlName: string;

  @Input() hasScheduledPaymentInstances = false;

  @Input() set refObjectType(refObjectType: NodeTypeIds) {
    this._refObjectType = refObjectType;
    this.getTaxAccountsByType(this._taxGroupType);
  }

  @Input() set taxGroupType(taxGroupType: TaxAccountGroupType) {
    this._taxGroupType = taxGroupType;
    this.getTaxAccountsByType(this._taxGroupType);
    this.baseTaxAccount =
      this._taxGroupType === TaxAccountGroupType.INCOMING || this._taxGroupType === TaxAccountGroupType.ALL
        ? TaxAccountType.I_NONE
        : TaxAccountType.O_NONE;
  }

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;
      this._formGroup.controls[this.formControlName].valueChanges.subscribe((value) => {
        if (!this.hasScheduledPaymentInstances) {
          this.selectAccount(value ?? this.baseTaxAccount);
        }
      });
    }
  }

  @Input() set accountWasClicked(accountWasClicked: boolean) {
    if (accountWasClicked) {
      if (
        this._taxGroupType === TaxAccountGroupType.INCOMING ||
        this._taxGroupType === TaxAccountGroupType.ALL
      ) {
        this.selectAccount(TaxAccountType.I_NONE);
      } else {
        this.selectAccount(TaxAccountType.O_NONE);
      }
    }
  }

  @Output() taxAccountChange = new EventEmitter<number | string>();

  // abstract getter from CustomFormControlBaseClassComponent
  get empty(): boolean {
    return (
      this._value === null || this._value === '' || (typeof this._value !== 'string' && isNaN(this._value))
    );
  }

  constructor(
    protected _focusMonitor: FocusMonitor,
    protected _elementRef: ElementRef<HTMLElement>,
    @Optional() @Self() public ngControl: NgControl,
    private accountService: AccountService,
  ) {
    super(_focusMonitor, _elementRef, ngControl);
  }

  selectAccount(accountId: string | number): void {
    this.taxAccountChange.emit(accountId);
  }

  private getTaxAccountsByType(taxTypeGroup: TaxAccountGroupType): void {
    this.taxAccounts = this.accountService.getTaxAccountGroupsByType(taxTypeGroup);
  }
}
