import { Component, Input, Optional, Self, ElementRef } from '@angular/core';
import { NgControl } from '@angular/forms';
import { FocusMonitor } from '@angular/cdk/a11y';
import { FloatLabelType, MatFormFieldAppearance } from '@angular/material/form-field';
import { CustomFormControlBaseClassFactory } from '@app/shared/abstracts/custom-form-control-base-class.factory';

const selector = 'do-number-input';

const CustomFormControlBaseClass = CustomFormControlBaseClassFactory<number>({
  selector,
  valueTransformer: (val) => (val === null || val === '' ? null : Number(val)),
});

@Component({
  selector,
  templateUrl: './number-input.component.html',
  styleUrls: ['./number-input.component.scss'],
})
export class NumberInputComponent extends CustomFormControlBaseClass {
  // abstract getter from CustomFormControlBaseClass
  get empty(): boolean {
    return this._value === null || isNaN(this._value) || (!this.allowNegativeNumbers && !(this._value > -1));
  }

  @Input() label = '';

  @Input() decimal: boolean;

  @Input() disabledControl: boolean;

  // limiting max value by default to 100 Billions ;)
  @Input() maxValue = 100000000000;

  @Input() allowNegativeNumbers: boolean;

  @Input() floatLabel: FloatLabelType;

  @Input() appearance: MatFormFieldAppearance = 'outline';

  @Input() readonly: boolean;

  @Input() disabled: boolean;

  constructor(
    protected _focusMonitor: FocusMonitor,
    protected _elementRef: ElementRef<HTMLElement>,
    @Optional() @Self() public ngControl: NgControl,
  ) {
    super(_focusMonitor, _elementRef, ngControl);
  }
}
