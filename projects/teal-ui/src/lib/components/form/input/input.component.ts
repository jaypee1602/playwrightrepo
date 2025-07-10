import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  EventEmitter,
  forwardRef,
  input,
  model,
  output,
  Provider,
  signal,
  ViewChild,
} from '@angular/core';
import { NgIcon } from '@ng-icons/core';

import { ControlValueAccessor, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { provideIcons } from '../../../common/provide-icons';
import { TealUIButtonComponent } from '../../atomic/button/button.component';
import {
  clearVariance,
  hintVariance,
  hostVariance,
  InputInputProps,
  InputProps,
  inputVariance,
  labelVariance,
} from './input.variance';

const TEALUI_INPUT_VALUE_ACCESSOR: Provider = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => TealUIInputComponent),
  multi: true,
};

@Component({
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'tealui-input',
  template: `
    <div
      tabindex="0"
      [class]="classes()"
      (click)="inputRef.nativeElement.focus()"
      (keypress.enter)="inputRef.nativeElement.focus()"
    >
      @if (leading()) {
        <span class="tw-ml-1 tw-pr-0 tw-select-none">{{ leading() }}</span>
      }

      @if (leadingIcon()) {
        <ng-icon class="tw-ml-1 tw-pr-0 tw-select-none" [name]="leadingIcon()" />
      }

      @if (multiline()) {
        <textarea
          #inputEl
          rows="5"
          role="input"
          tabindex="0"
          [class]="inputClasses()"
          [class.tw-resize-none]="true"
          [attr.name]="name()"
          [attr.type]="_type()"
          [attr.min]="min()"
          [attr.max]="max()"
          [attr.disabled]="attrAriaDisabled()"
          [attr.aria-disabled]="attrAriaDisabled()"
          [attr.formControlName]="formControlName()"
          [attr.placeholder]="placeholder()"
          [attr.pattern]="_pattern()"
          [attr.aria-invalid]="attrAriaInvalid()"
          [attr.aria-errormessage]="attrAriaErrorMessage()"
          (blur)="handleBlur($event)"
          (input)="onInput()"
        ></textarea>
      } @else {
        <input
          #inputEl
          role="input"
          tabindex="0"
          autocomplete="off"
          [class]="inputClasses()"
          [attr.name]="name()"
          [attr.type]="_type()"
          [attr.min]="min()"
          [attr.max]="max()"
          [attr.disabled]="attrAriaDisabled()"
          [attr.aria-disabled]="attrAriaDisabled()"
          [attr.formControlName]="formControlName()"
          [attr.name]="formControlName()"
          [attr.placeholder]="placeholder()"
          [attr.pattern]="_pattern()"
          [attr.aria-invalid]="attrAriaInvalid()"
          [attr.aria-errormessage]="attrAriaErrorMessage()"
          (blur)="handleBlur($event)"
          (input)="onInput()"
          (keydown.enter)="handleBlur($event)"
          (keydown.arrowup)="arrowUp($event)"
          (keydown.arrowdown)="arrowDown($event)"
        />
      }

      <div class="tw-inline">
        <tealui-button
          name="clear"
          tabindex="0"
          size="small"
          icon="monoClose"
          ghost="true"
          aria-label="clear"
          [class]="clearClasses()"
          (click)="clear()"
        />
      </div>

      @if (trailing()) {
        <span class="tw-text-teal-grey-900 tw-mr-2 tw-pr-1 tw-select-none">{{ trailing() }}</span>
      }

      @if (trailingIcon()) {
        <ng-icon class="tw-mr-2 tw-pr-1 tw-select-none" [name]="trailingIcon()" />
      }

      @if (hasLabel()) {
        <label [class]="labelClasses()">{{ label() }}{{ required() ? ' *' : '' }}</label>
      }
    </div>
    @if (showHint()) {
      <div [class]="hintClasses()">
        @if (hasHint()) {
          <ng-icon name="monoCircleInformation" />
        }
        <span>{{ hintMessage() }}</span>
      </div>
    }
  `,
  host: {
    class: 'tw-relative tw-flex tw-flex-col',
  },
  styles: [
    `
      :host {
        input::-webkit-outer-spin-button,
        input::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
      }
    `,
  ],
  imports: [CommonModule, NgIcon, TealUIButtonComponent, ReactiveFormsModule],
  viewProviders: [provideIcons()],
  providers: [TEALUI_INPUT_VALUE_ACCESSOR],
})
export class TealUIInputComponent implements ControlValueAccessor, AfterViewInit {
  @ViewChild('inputEl') inputRef: ElementRef<HTMLInputElement>;

  protected inputValue = '';

  multiline = input<boolean>(false);

  /**  */
  height = input<InputInputProps['height']>('medium');

  /** The internal name of the input, often used in form submissions. */
  name = input<string | undefined>(undefined);

  /** The unique ID of the input, useful for associating with a label. */
  id = input<string | undefined>(undefined);

  /** The visible label for the input – can be a number or string. */
  label = input<string>();

  /** The current value of the input, bound to the model. */
  value = model<number | string>();

  /** Used for Angular Reactive Forms to bind the field to a FormControl. */
  formControlName = input<string | undefined>(undefined);

  /** The input type, such as 'text', 'number', 'email', or 'password'. */
  type = input<'text' | 'number' | 'email' | 'password' | 'iban'>('text');

  /** Indicates whether the field is required. */
  required = input<boolean>(false);

  /** Minimum allowed numeric value (for number inputs). */
  min = input<number | undefined>(undefined);

  /** Maximum allowed numeric value (for number inputs). */
  max = input<number | undefined>(undefined);

  /** Step size for numeric input increment/decrement. */
  step = input<number>(1);

  /**  */
  showThousandsSeparator = input(true, {
    transform: booleanAttribute,
  });

  /** Minimum number of decimal places to display. */
  minimumFractionDigits = input<number>(2);

  /** Maximum number of decimal places to display. */
  maximumFractionDigits = input<number>(20);

  /** The locale used for formatting numbers, e.g., 'de-DE'. */
  locale = input<string>('de-DE');

  /** Disables the input field when true. */
  disabled = input<boolean>(false);

  /** Shows a clear button to reset the input value. */
  clearable = input<boolean>(true);

  /** Enables a transparent (ghost) style for the input. */
  ghost = input<boolean>(false);

  /** Indicates an error state – can be a boolean or an error message. */
  error = input<boolean | string>(false);

  /** Placeholder text displayed when the input is empty. */
  placeholder = input<string | undefined>(undefined);

  /** Optional helper text displayed below the input. */
  hint = input<string | undefined>(undefined);

  /** Text or element displayed before the input content. */
  leading = input<string | undefined>(undefined);

  /** Icon displayed at the start (left side) of the input. */
  leadingIcon = input<string | undefined>(undefined);

  /** Text or element displayed after the input content. */
  trailing = input<string | undefined>(undefined);

  /** Icon displayed at the end (right side) of the input. */
  trailingIcon = input<string | undefined>(undefined);

  /** Additional CSS classes for customizing the input’s appearance. */
  class = input<string | undefined>(undefined);

  /** Background style variant, e.g., 'false', 'grey', etc. */
  background = input<InputProps['background'] | undefined>(undefined);

  /** Emits when the input value changes. */
  changed = output<string | number>();

  /** Emits  */
  afterBlur = output<void>();

  private _disabled = false;
  // private _touched = false;
  private _touched = signal(false);
  protected canClear = signal(false);
  protected _type = computed(() => (this.type() === 'number' ? 'text' : this.type()));
  protected _pattern = computed(() => (this.type() === 'number' ? '[0-9],.' : undefined));
  protected _onTouched = new EventEmitter();

  constructor() {
    effect(
      () => {
        const _value = this.value();
        const formatted = this.formatValue(_value);
        this.setInput(formatted);
      },
      {
        allowSignalWrites: true,
      },
    );

    this._onTouched.subscribe(() => {
      this._touched.set(true);
    });
  }

  ngAfterViewInit(): void {
    this.checkClearable();
  }

  setInput(value: string) {
    this.inputRef.nativeElement.value = value ?? '';
    this.checkClearable();
  }

  // Hint
  hintMessage = computed(() => {
    if (this.hasError()) return this.errorMessage();
    return this.hint() ?? '';
  });

  showHint = computed(() => {
    const hint = this.hint();
    if (this.hasError()) return true;
    if (this.formControlName()?.length > 0) return true;
    if (hint?.length > 0) return true;
    return false;
  });

  hasHint = computed(() => {
    const hint = this.hint();
    if (this.hasError()) return true;
    if (hint?.length > 0) return true;
    return false;
  });

  // Error
  errorMessage = computed(() => {
    const error = this.error();
    if (error === true) return 'Error';
    if (typeof error === 'string') return error;
    return '';
  });

  hasError = computed(() => {
    if (this._touched() !== true) return false;
    const error = this.error();
    if (error === true) return true;
    if (typeof error === 'string') return true;
    return false;
  });

  // Classes
  classes = computed(() =>
    hostVariance({
      class: this.class() ?? '',
      background: this.background() ?? true,
      error: this.hasError() ?? false,
      ghost: this.ghost() ?? false,
      disabled: this.attrDisabled() ?? false,
      label: this.hasLabel() ?? false,
    }),
  );

  inputClasses = computed(() =>
    inputVariance({
      height: this.height(),
    }),
  );

  clearClasses = computed(() =>
    clearVariance({
      canClear: this.canClear(),
    }),
  );

  labelClasses = computed(() =>
    labelVariance({
      error: this.hasError() ?? false,
      disabled: this.attrDisabled() ?? false,
    }),
  );

  hintClasses = computed(() =>
    hintVariance({
      error: this.hasError() ?? false,
    }),
  );

  // Disabled
  attrDisabled = computed(() => (this.disabled() || this._disabled ? true : null));

  // Aria
  attrAriaDisabled = computed(() => (this.disabled() || this._disabled ? true : null));
  attrAriaInvalid = computed(() => (this.hasError() ? true : null));
  attrAriaErrorMessage = computed(() => (this.hasError() ? this.errorMessage() : null));

  // Label
  hasLabel = computed(() => {
    return this.label() && !this.ghost();
  });

  // Clearable
  checkClearable() {
    const hasValue = this.inputRef?.nativeElement.value.length > 0;
    const isDisabled = this.disabled() || this._disabled;
    const isClearable = this.clearable();
    this.canClear.update(() => hasValue && !isDisabled && isClearable);
  }

  clear() {
    if (!this.canClear()) return;
    this.setInput(null);
    this.value.set(null);
    this.changed.emit(null);
    this.inputRef.nativeElement.focus();
  }

  // Reactive Forms
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  writeValue(obj: any): void {
    this.value.update(() => obj);
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  registerOnChange(fn: any): void {
    this.changed.subscribe(fn);
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  registerOnTouched(fn: any): void {
    this._onTouched.subscribe(fn);
  }

  setDisabledState?(isDisabled: boolean): void {
    this._disabled = isDisabled;
  }

  //
  onInput() {
    this.checkClearable();
  }

  arrowUp(e) {
    e.preventDefault();
    e.stopPropagation();
    if (this.type() !== 'number') return;
    const value = this.parseValue(this.inputRef.nativeElement.value);
    if (typeof value === 'number') {
      this.setInput(this.formatValue(value + this.step()));
      this.changed.emit(value + this.step());
    }
  }

  arrowDown(e) {
    e.preventDefault();
    e.stopPropagation();
    if (this.type() !== 'number') return;
    const value = this.parseValue(this.inputRef.nativeElement.value);
    if (typeof value === 'number') {
      this.setInput(this.formatValue(value - this.step()));
      this.changed.emit(value - this.step());
    }
  }

  handleBlur(e) {
    this.formatInput(e);
    this.afterBlur?.emit();
  }

  // Format
  formatInput(e) {
    const target = e.target as HTMLInputElement;
    const value = target.value === '' ? '' : this.parseValue(target.value);
    const formatted = this.formatValue(value);
    this.setInput(formatted);
    this.changed.emit(value);
    this._onTouched.emit();
  }

  private parseValue(value: string): number | string {
    if (this.type() === 'number') {
      const parts = this.formatter.formatToParts(1234567.89);
      const groupSeparator = parts.find((p) => p.type === 'group')?.value || '';
      const decimalSeparator = parts.find((p) => p.type === 'decimal')?.value || '.';
      const _value = value
        .replace(new RegExp(`\\${groupSeparator}`, 'g'), '')
        .replace(new RegExp(`\\${decimalSeparator}`, 'g'), '.');
      const number = Number(_value);
      const fac = Math.pow(10, this.minimumFractionDigits());
      return Math.round(number * fac) / fac;
    }

    if (this.type() === 'iban') {
      return value.replace(/ /g, '');
    }

    return value;
  }

  private get formatter() {
    return new Intl.NumberFormat(this.locale(), {
      style: 'decimal',
      minimumFractionDigits: this.minimumFractionDigits(),
      maximumFractionDigits: this.maximumFractionDigits(),
    });
  }

  private formatValue(_value: number | string): string {
    if (_value == null || _value === '') return '';

    if (this.type() === 'number') {
      if (_value == null || isNaN(_value as number)) return '';

      if (this.min() !== undefined && (_value as number) < this.min()) {
        return this.formatNumber(this.min());
      }

      if (this.max() !== undefined && (_value as number) > this.max()) {
        return this.formatNumber(this.max());
      }

      if (_value == null || _value === '') return '';

      return this.formatNumber(_value as number);
    }

    if (this.type() === 'iban') {
      const iban = _value as string;

      if (iban.length > 0) {
        return iban.replace(/(.{4})/g, '$1 ').trim();
      }

      return iban;
    }

    return _value as string;
  }

  private formatNumber(value: number): string {
    let formatted = this.formatter.format(value);

    if (!this.showThousandsSeparator()) {
      // Remove thousands separator if not needed
      const parts = formatted.split(
        this.formatter.formatToParts(1234567.89).find((p) => p.type === 'group')?.value || ',',
      );
      formatted = parts.join('');
    }

    return formatted;
  }
}
