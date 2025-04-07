import { Directive, ElementRef, HostListener, input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { LanguageService } from '@app/shared/services/local';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[doNumberFormatter]',
  standalone: true,
})
export class NumberFormatterDirective implements OnInit, OnChanges {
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

  public asyncValue = input<number>(null);

  public allowNegative = input<boolean>(true);

  public asyncInit = false;

  constructor(
    private el: ElementRef<HTMLInputElement>,
    private languageService: LanguageService,
    private attachedForm: NgControl,
  ) {}

  ngOnInit() {
    if (this.el.nativeElement.value) {
      this.formatValueWithCurrency(true);
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    // Format only on first load of async value
    if (changes.asyncValue && !this.asyncInit) {
      if (!changes.asyncValue.firstChange) {
        this.asyncInit = true;
      }
      this.formatValueWithCurrency(true);
    }
  }

  public transformAndSetValue() {
    const { value } = this.el.nativeElement;
    this.attachedForm.control.setValue(this.formatCurrency(value, true));
  }

  @HostListener('input', ['$event'])
  onInput(event: Event) {
    const valueInput = event.target as HTMLInputElement;
    const rawValue = this.allowNegative() ? valueInput.value : valueInput.value.replace('-', '');
    const cursorPosition = valueInput.selectionStart;
    const formattedValue = this.formatCurrency(rawValue, false);

    this.attachedForm.control.setValue(formattedValue);

    // Calculate the difference in length between the raw and formatted values
    const lengthDifference = formattedValue.length - rawValue.length;

    // Restore the cursor position, adjusted by the length difference
    this.setCursorPosition(valueInput, cursorPosition + lengthDifference);
  }

  private setCursorPosition(valueInput: HTMLInputElement, position: number): void {
    valueInput.setSelectionRange(position, position);
  }

  @HostListener('blur')
  onBlur() {
    if (this.el.nativeElement.value) {
      this.formatValueWithCurrency(true);
    }
  }

  @HostListener('focus')
  onFocus() {
    if (this.el.nativeElement.value) {
      this.formatValue();
    }
  }

  public getAttachedFormName(): string {
    return this.attachedForm.name as string;
  }

  private formatValue() {
    const valueInput = this.el.nativeElement;
    valueInput.value = this.formatCurrency(valueInput.value, false);
  }

  private formatValueWithCurrency(onInit = false) {
    const valueInput = this.el.nativeElement;
    valueInput.value = this.formatCurrency(valueInput.value, true, onInit);
    if (onInit) {
      setTimeout(() => {
        this.attachedForm.control.setValue(valueInput.value);
      });
    }
  }

  // Allow negative sign and remove any non-numeric characters except for the decimal separator
  private formatNumericValue(numericValue: string, onInit: boolean): string {
    let value = numericValue;
    if (this.locale().includes('en')) {
      // Remove all non-numeric characters except for '.' and '-'
      return value.replace(/[^\d.,-]/g, '').replace(/,/g, '');
    }
    // Handle German formatting
    if (onInit) {
      value = this.languageService.transformNumberIntoGermanFormat(value);
    }
    value = value.replace(/[^0-9,-]/g, '');
    if (!onInit) {
      value = this.languageService.transformNumberIntoGermanFormat(value);
    }
    return value;
  }

  private formatCurrency(value: string, addCurrency: boolean, onInit = false): string {
    let numericValue = value;
    if (!numericValue) {
      return '';
    }

    numericValue = this.formatNumericValue(numericValue, onInit);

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
}
