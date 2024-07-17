import { Directive, HostListener, Input } from '@angular/core';
import { NgControl } from '@angular/forms';
import { LIMIT_INPUT_MAX_VALUE } from '@app/shared/constants';
import { LanguageService } from '@app/shared/services/local';

@Directive({
  selector: '[doRestrictInput]',
})
export class RestrictInputDirective {
  @Input() public maxValue: number = LIMIT_INPUT_MAX_VALUE;

  @Input() public minValue: number = -LIMIT_INPUT_MAX_VALUE;

  @Input() set initialValue(value: number) {
    const formattedInitialValue = this.putThousandSeparators(value?.toString());
    this.ngControl?.control?.setValue(formattedInitialValue, { emitEvent: true });
  }

  constructor(
    private ngControl: NgControl,
    private languageService: LanguageService,
  ) {}

  @HostListener('input', ['$event']) onInputChange(event: any) {
    const initialValue = this.ngControl.value;
    let { value } = event.target;

    // clean up entered value to prepare for formatting
    value = value
      .replace(RegExp('\\' + this.thousandSeparator(), 'g'), '') // eslint-disable-line
      .replace(RegExp('[^0-9' + this.decimalSeparator() + '-]+', 'g'), ''); // eslint-disable-line

    const dashCount = (value.match(/-/g) || []).length;
    const decimalSeparatorCount = (value.match(RegExp('\\' + this.decimalSeparator(), 'g')) || []).length; // eslint-disable-line

    // Restrict starting with a dot/comma (based on locale)
    if (value.startsWith(this.decimalSeparator())) {
      value = value.replace(this.decimalSeparator(), '');
    }

    // If more than one dash, remove the last one entered
    if (dashCount > 1) {
      value = value.replace(/-(?=.*-)/g, '');
    }

    // If more than one dot/comma, remove all but the first (it's for decimal point)
    if (decimalSeparatorCount > 1) {
      value =
        value.split(this.decimalSeparator()).slice(0, 2).join(this.decimalSeparator()) +
        value.split(this.decimalSeparator()).slice(2).join('');
    }

    // If dash is not at the start, move it to the start
    if (value.indexOf('-') > 0) {
      value = `-${value.replace(/-/g, '')}`;
    }

    // if value is more that max number, it sets maximum value
    if (+value > this.maxValue) {
      value = this.maxValue.toString();
    }

    // if value is less that min number, it sets minimum value
    if (+value < this.minValue) {
      value = this.minValue.toString();
    }

    value = this.putThousandSeparators(value);

    // Only update the value if it has changed
    if (value !== initialValue) {
      this.ngControl.control.setValue(value, { emitEvent: true });
    }
  }

  // puts thousand separators for integer part of number
  private putThousandSeparators(value: string): string {
    let tempValue = value?.toString();
    if (this.languageService.getCurrentLocale() === 'de') {
      tempValue = tempValue?.replace(/\./g, ',');
    }
    const parts = tempValue?.split(this.decimalSeparator());
    const formattedIntegerPart = this.formatNumber(parts?.[0]);
    const decimalPart = parts?.[1] || '';
    return parts?.length > 1
      ? `${formattedIntegerPart}${this.decimalSeparator()}${decimalPart}`
      : formattedIntegerPart;
  }

  // Matches positions between groups of three digits in a number for inserting thousands separators.
  private formatNumber(value: string): string {
    if (!value) {
      return '';
    }

    if (
      value?.toString()?.length > this.maxValue?.toString().length &&
      value?.toString()?.length > this.minValue?.toString().length
    ) {
      return value?.toString();
    }

    // this regex causes security warning, it can caouse performance issues, if string length is too long
    // but we're restricting it, so it won't cause an issue
    return value?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, this.thousandSeparator());
  }

  private thousandSeparator(): '.' | ',' {
    return this.languageService.getThousandSeparator();
  }

  private decimalSeparator(): '.' | ',' {
    return this.languageService.getDecimalSeparator();
  }
}
