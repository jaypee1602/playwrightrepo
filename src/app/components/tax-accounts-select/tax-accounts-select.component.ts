import { Component, ElementRef, EventEmitter, Input, Optional, Output, Self } from '@angular/core';
import { CustomFormControlBaseClassFactory } from '@app/shared/abstracts/custom-form-control-base-class.factory';
import { FocusMonitor } from '@angular/cdk/a11y';
import { NgControl } from '@angular/forms';
import { AccountService } from '@app/core/services';
import { NodeTypeIds } from '@app/core/models';
import { REVERSE_CHARGE_TAXES } from '@app/constants';

const selector = 'do-tax-accounts-select';

const CustomFormControlBaseClass = CustomFormControlBaseClassFactory<number>({
  selector,
  valueTransformer: (val: any) => Number(val),
});

@Component({
  selector,
  templateUrl: './tax-accounts-select.component.html',
})
export class TaxAccountsSelectComponent extends CustomFormControlBaseClass {
  taxAccounts = [];

  _refObjectType: NodeTypeIds;

  @Input() label = '';

  @Input() set refObjectType(refObjectType: NodeTypeIds) {
    this._refObjectType = refObjectType;
    if (refObjectType) {
      this.mapReverseChangeTaxes(refObjectType);
    }
  }

  @Output() taxAccountChange = new EventEmitter<any>();

  // abstract getter from CustomFormControlBaseClass
  get empty() {
    return this._value === null || isNaN(this._value);
  }

  constructor(
    protected _focusMonitor: FocusMonitor,
    protected _elementRef: ElementRef<HTMLElement>,
    @Optional() @Self() public ngControl: NgControl,
    private accountService: AccountService,
  ) {
    super(_focusMonitor, _elementRef, ngControl);
    this.accountService.getTaxAccounts().then((taxAccounts) => {
      this.taxAccounts = [...taxAccounts];
      if (this._refObjectType && this.taxAccounts) {
        this.mapReverseChangeTaxes(this._refObjectType);
      }
    });
  }

  mapReverseChangeTaxes(refObjectType) {
    // this code it's just to understand how we could map accounts
    const taxes = REVERSE_CHARGE_TAXES.map((item) => {
      return { ...item, id: refObjectType + item.id };
    });
    this.taxAccounts.push(...taxes);
  }

  selectAccount(accountId) {
    this.taxAccountChange.emit(accountId);
  }
}
