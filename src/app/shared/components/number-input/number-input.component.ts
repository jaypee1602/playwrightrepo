import { Component, Input, Optional, Self, ElementRef } from '@angular/core';
import { NgControl } from '@angular/forms';
import { FocusMonitor } from '@angular/cdk/a11y';
import { MatFormFieldAppearance } from '@angular/material/form-field';
import { CustomFormControlBaseClassComponentFactory } from '@app/shared/abstracts/custom-form-control-base-class.factory';
import { LIMIT_INPUT_MAX_VALUE } from '@app/shared/constants';

const selector = 'do-number-input';

const CustomFormControlBaseClassComponent = CustomFormControlBaseClassComponentFactory<number>({
  selector,
  valueTransformer: (val) => (val === null || val === '' ? null : Number(val)),
});

@Component({
  selector,
  templateUrl: './number-input.component.html',
  styleUrls: ['./number-input.component.scss'],
})
export class NumberInputComponent extends CustomFormControlBaseClassComponent {
  // abstract getter from CustomFormControlBaseClassComponent
  get empty(): boolean {
    return this._value === null || isNaN(this._value) || (!this.allowNegativeNumbers && !(this._value > -1));
  }

  @Input() label = '';

  @Input() decimal: boolean;

  @Input() disabledControl: boolean;

  // limiting max value by default to 100 Billions ;)
  @Input() maxValue = LIMIT_INPUT_MAX_VALUE;

  @Input() allowNegativeNumbers: boolean;

  @Input() floatLabel = true;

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
