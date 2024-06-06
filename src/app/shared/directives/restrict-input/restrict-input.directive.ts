import { Directive, HostListener } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[doRestrictInput]'
})
export class RestrictInputDirective {
  constructor(private control: NgControl) {}

  @HostListener('input', ['$event']) onInputChange(event: any) {
    const initialValue = this.control.value;
    let value = event.target.value;

    // Replace Comma with dots and remove invalid characters
    value = value.replace(/,/g, '.').replace(/[^0-9\.\-]+/g, '');

    const dashCount = (value.match(/\-/g) || []).length;
    const dotCount = (value.match(/\./g) || []).length;

    // If more than one dash, remove the last one entered
    if (dashCount > 1) {
      value = value.replace(/-(?=.*-)/, ''); // Remove the first dash
    }

    // If more than one dot, remove all but the first
    if (dotCount > 1) {
      value = value.split('.').slice(0, 2).join('.') + value.split('.').slice(2).join('');
    }

    // If dash is not at the start, move it to the start
    if (value.indexOf('-') > 0) {
      value = '-' + value.replace(/\-/g, '');
    }

    // Only update the value if it has changed
    if (value !== initialValue) {
      this.control.control.setValue(value, { emitEvent: true });
    }
  }
}