import { Directive, Input, HostListener } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[maxInputValue]',
})
export class MaxInputValueDirective {
  @Input() public maxValue: number;

  @Input() public minValue: number;

  constructor(private ngControl: NgControl) {}

  @HostListener('input', ['$event']) onInput(): void {
    const val = parseFloat(this.ngControl.control.value);
    if (this.maxValue !== null && this.maxValue !== undefined && val >= this.maxValue) {
      this.ngControl.control.setValue(this.maxValue.toString());
    }

    if (this.minValue !== null && this.minValue !== undefined && val <= this.minValue) {
      this.ngControl.control.setValue(this.minValue.toString());
    }
  }
}
