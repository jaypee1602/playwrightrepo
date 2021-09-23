import { Component, ElementRef, EventEmitter, Input, Optional, Output, Self } from '@angular/core';
import { CustomFormControlBaseClassFactory } from '@app/shared/abstracts/custom-form-control-base-class.factory';
import { FocusMonitor } from '@angular/cdk/a11y';
import { NgControl } from '@angular/forms';
import { AccountService } from '@app/core/services';
import { NodeTypeIds } from '@app/core/models';

const selector = 'do-tax-accounts-select';

const CustomFormControlBaseClass = CustomFormControlBaseClassFactory<string | number>({
  selector,
  valueTransformer: (val) => val,
});

@Component({
  selector,
  templateUrl: './tax-accounts-select.component.html',
})
export class TaxAccountsSelectComponent extends CustomFormControlBaseClass {
  taxAccounts = [];

  _refObjectType: NodeTypeIds;

  @Input() label = '';

  private _isApplicableForReverseCharge = false;

  @Input()
  set isApplicableForReverseCharge(value: boolean) {
    this._isApplicableForReverseCharge = value;
    this.getTaxAccounts();
  }

  get isApplicableForReverseCharge(): boolean {
    return this._isApplicableForReverseCharge;
  }

  @Input() set refObjectType(refObjectType: NodeTypeIds) {
    this._refObjectType = refObjectType;
    this.getTaxAccounts();
  }

  @Output() taxAccountChange = new EventEmitter<number | string>();

  // abstract getter from CustomFormControlBaseClass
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

  private getTaxAccounts() {
    this.taxAccounts = this.accountService.getTaxAccountGroups(
      this._refObjectType,
      this.isApplicableForReverseCharge,
    );
  }
}
