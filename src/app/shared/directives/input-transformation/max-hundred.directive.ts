import { Directive, ElementRef, HostListener } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[doMaxHundred]',
  standalone: true,
})
export class MaxHundredDirective {
  constructor(
    private el: ElementRef<HTMLInputElement>,
    private control: NgControl,
  ) {}

  @HostListener('input', ['$event'])
  onInput(event: InputEvent) {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/[^0-9]/g, '');
    
    if (Number(value) > 100) {
      value = '100';
    }
    
    input.value = value;
    this.control.control?.setValue(value ? Number(value) : null);
  }
}