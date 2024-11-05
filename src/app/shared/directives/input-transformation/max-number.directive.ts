import { Directive, ElementRef, HostListener, input } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[doMaxNumber]',
  standalone: true,
})
export class MaxNumberDirective {
  public maxNumber = input(100);
  constructor(
    private el: ElementRef<HTMLInputElement>,
    private control: NgControl,
  ) {}

  @HostListener('input', ['$event'])
  onInput(event: InputEvent) {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/[^0-9]/g, '');

    if (Number(value) > this.maxNumber()) {
      value = this.maxNumber().toString();
    }

    input.value = value;
    this.control.control?.setValue(value ? Number(value) : null);
  }
}
