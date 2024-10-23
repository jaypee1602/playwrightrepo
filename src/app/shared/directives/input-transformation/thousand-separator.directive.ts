import { Directive, ElementRef, HostListener, input } from '@angular/core';
import { NgControl } from '@angular/forms';
import { LanguageService } from '@app/shared/services/local';

@Directive({
  selector: '[doThousandSeparator]',
  standalone: true,
})
export class ThousandSeparatorDirective {
  public locale = input<string>('en-US'); // Default locale

  constructor(
    private el: ElementRef,
    private attachedForm: NgControl,
    private languageService: LanguageService,
  ) {}

  public transformValue() {
    this.attachedForm.control.setValue(this.formatValue(this.el.nativeElement.value));
  }

  @HostListener('input', ['$event.target.value'])
  onInput(value: string): void {
    const valueInput = this.el.nativeElement as HTMLInputElement;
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

  private formatValues(value: string): string {
    // Remove any non-numeric characters except for the decimal point
    const numericValue = value.replace(/[^0-9.]/g, '');

    // Convert the string to a number
    const numberValue = parseFloat(numericValue);

    // Format the number with thousands separators
    if (!isNaN(numberValue)) {
      return new Intl.NumberFormat(this.locale()).format(numberValue);
    }

    return '';
  }

  private formatValue(value: string): string {
    let numericValue = value;
    if (!numericValue) {
      return '';
    }

    // Allow negative sign and remove any non-numeric characters except for the decimal separator
    if (this.locale().includes('en')) {
      numericValue = numericValue.replace(/[^\d.,-]/g, '');
      numericValue = numericValue.replace(/,/g, '');
    } else {
      numericValue = numericValue.replace(/[^0-9,-]/g, '');
    }

    // Handle the case where the input is just a negative sign
    if (numericValue === '-') {
      return numericValue;
    }

    const decimalSeperator = this.languageService.getDecimalSeparator();
    const endsWithDecimalSeperator = numericValue.endsWith(decimalSeperator);

    let integerPart: string;
    let decimalPart: string;

    if (numericValue.includes(decimalSeperator)) {
      [integerPart, decimalPart = ''] = numericValue.split(decimalSeperator);
      if (decimalPart.length > 2) {
        decimalPart = decimalPart.slice(0, 2);
      }
    } else {
      integerPart = numericValue;
      decimalPart = '';
    }

    // Add thousand separators to the integer part
    integerPart = parseFloat(integerPart || '0').toLocaleString(this.locale(), {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });

    let formattedValue = `${integerPart}`;

    if (endsWithDecimalSeperator) {
      // Preserve the trailing comma if the user has just typed it
      formattedValue += decimalSeperator;
    } else if (decimalPart) {
      formattedValue += `${decimalSeperator}${decimalPart}`;
    }

    return formattedValue;
  }
}
