import { Directive, ElementRef, HostListener, input } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[doNoNegative]',
  standalone: true,
})
export class NoNegativeDirective {
  public locale = input('de-DE', {
    transform: (value: string) => {
      if (value === 'de') {
        return 'de-DE';
      }
      if (value === 'en') {
        return 'en-US';
      }
      return value;
    },
  });

  constructor(
    private el: ElementRef<HTMLInputElement>,
    private attachedForm: NgControl,
  ) {}

  @HostListener('input', ['$event'])
  onInput(event: Event) {
    const valueInput = event.target as HTMLInputElement;
    const rawValue = valueInput.value;
    const cursorPosition = valueInput.selectionStart;
    const formattedValue = this.formatValue(rawValue);

    this.attachedForm.control.setValue(formattedValue);

    // Calculate the difference in length between the raw and formatted values
    const lengthDifference = formattedValue.length - rawValue.length;

    // Restore the cursor position, adjusted by the length difference
    this.setCursorPosition(valueInput, cursorPosition + lengthDifference);
  }

  private setCursorPosition(valueInput: HTMLInputElement, position: number): void {
    valueInput.setSelectionRange(position, position);
  }

  private formatValue(value: string): string {
    const positiveValue = value.replace(/-/g, '');
    return positiveValue;
  }
}
