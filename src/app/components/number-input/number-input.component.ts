import { Component, Input, Optional, Self, ElementRef } from '@angular/core';
import { NgControl } from '@angular/forms';
import { MatFormFieldControl } from '@angular/material/form-field';
import { FocusMonitor } from '@angular/cdk/a11y';
import { CustomFormControlBaseClassFactory } from '@app/shared/abstracts/custom-form-control-base-class.factory';

const CustomFormControlBaseClass = CustomFormControlBaseClassFactory<number>({
  controlType: 'number-input',
  valueTransformer: (val: any) => Number(val),
});

@Component({
  selector: 'do-number-input',
  templateUrl: './number-input.component.html',
  styleUrls: ['./number-input.component.scss'],
  providers: [
    { provide: MatFormFieldControl, useExisting: NumberInputComponent },
  ],
})
export class NumberInputComponent extends CustomFormControlBaseClass {
  // abstract getter from CustomFormControlBaseClass
  get empty() {
    return (
      this._value === null ||
      isNaN(this._value) ||
      (!this.allowNegativeNumbers && !(this._value > -1))
    );
  }

  @Input() label = '';

  @Input() decimal: boolean;

  @Input() allowNegativeNumbers: boolean;

  constructor(
    protected _focusMonitor: FocusMonitor,
    protected _elementRef: ElementRef<HTMLElement>,
    @Optional() @Self() public ngControl: NgControl,
  ) {
    super(_focusMonitor, _elementRef, ngControl);
  }
}
