import { Directive, ElementRef, HostListener, input, OnInit } from '@angular/core';
import { LanguageService } from '@app/shared/services/local';

@Directive({
  selector: '[doNumberFormatter]',
  standalone: true,
})
export class NumberFormatterDirective implements OnInit {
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

  private lastCursorPosition: number = 0;

  constructor(
    private el: ElementRef<HTMLInputElement>,
    private languageService: LanguageService,
  ) {}

  ngOnInit() {
    if (this.el.nativeElement.value) {
      this.transformValue();
    }
  }

  public transformValue() {
    // Swap commas with temporary placeholders to prevent overwriting
    let transformedValue = this.el.nativeElement.value;
    if (this.locale().includes('en')) {
      transformedValue = transformedValue.replace(/,/g, 'TEMP_DOT');
      transformedValue = transformedValue.replace(/,/g, '.');
      transformedValue = transformedValue.replace(/TEMP_DOT/g, '.');
    } else {
      transformedValue = transformedValue.replace(/\./g, 'TEMP_COMMA');
      transformedValue = transformedValue.replace(/\./g, ',');
      transformedValue = transformedValue.replace(/TEMP_COMMA/g, ',');
    }
    // Update the input's value with the transformed value
    this.el.nativeElement.value = transformedValue;

    // Format the transformed value with currency
    this.formatValueWithCurrency();
  }

  @HostListener('input', ['$event'])
  onInput(event: Event) {
    const valueInput = event.target as HTMLInputElement;
    const rawValue = valueInput.value;

    // Format the value without the currency symbol
    const formattedValue = this.formatCurrency(rawValue, false);

    // Update the value
    valueInput.value = formattedValue;

    this.setCursorToEnd(valueInput);
  }

  @HostListener('blur')
  onBlur() {
    if (this.el.nativeElement.value) {
      this.formatValueWithCurrency();
    }
  }

  @HostListener('focus')
  onFocus() {
    if (this.el.nativeElement.value) {
      this.formatValue();
    }
  }

  private formatValue() {
    const valueInput = this.el.nativeElement;
    valueInput.value = this.formatCurrency(valueInput.value, false);
  }

  private formatValueWithCurrency() {
    const valueInput = this.el.nativeElement;
    valueInput.value = this.formatCurrency(valueInput.value, true);
  }

  private formatCurrency(value: string, addCurrency: boolean): string {
    let numericValue = value;
    if (this.locale().includes('en')) {
      // Remove currency symbol and spaces
      numericValue = numericValue.replace(/[^\d.,]/g, '');
      // Replace commas with nothing (remove thousand separators)
      numericValue = numericValue.replace(/,/g, '');
    } else {
      numericValue = numericValue.replace(/[^0-9,]/g, '');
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

    if (addCurrency) {
      if (decimalPart.length === 1) {
        decimalPart += '0';
      } else if (decimalPart === '') {
        decimalPart = '00';
      }
    }

    if (endsWithDecimalSeperator) {
      // Preserve the trailing comma if the user has just typed it
      formattedValue += decimalSeperator;
    } else if (decimalPart) {
      formattedValue += `${decimalSeperator}${decimalPart}`;
    }

    if (addCurrency) {
      formattedValue += ' €';
    }

    return formattedValue;
  }

  private setCursorToEnd(valueInput: HTMLInputElement): void {
    const { length } = valueInput.value;
    valueInput.setSelectionRange(length, length);
  }
}
