import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  EventEmitter,
  forwardRef,
  inject,
  input,
  model,
  output,
  Provider,
  Signal,
  signal,
  ViewChild,
} from '@angular/core';
import { NgIcon } from '@ng-icons/core';

import { ControlValueAccessor, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { provideIcons } from '../../../common/provide-icons';
import { TealUIButtonComponent } from '../../atomic/button/button.component';
import { DatePickerGranularity } from '../../composite/date-picker/date-picker.interface';
import { formatValue, parseValue } from './date-input.utils';
import {
  clearVariance,
  DateInputProps,
  hintVariance,
  hostVariance,
  inputVariance,
  labelVariance,
} from './date-input.variance';
import { POPOVER_DATA, PopoverData, TealUIPopoverComponent } from '../../atomic/popover/popover.component';
import { TealUIDatePickerComponent } from '../../composite/date-picker/date-picker.component';

const TEALUI_INPUT_VALUE_ACCESSOR: Provider = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => TealUIDateInputComponent),
  multi: true,
};

interface DatePopoverData {
  range: boolean;
  loading: Signal<boolean>;
  selected: Signal<TealUIDateInputValue>;
  minDate: Date | undefined;
  maxDate: Date | undefined;
  maxGranularity: DatePickerGranularity;
  selectionChanged: (selected: TealUIDateInputValue) => void;
}

type TealUIDateInputValue = Date | [Date, Date] | null;

@Component({
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    NgIcon,
    TealUIButtonComponent,
    TealUIPopoverComponent,
    TealUIDatePickerComponent,
    ReactiveFormsModule,
  ],
  template: `
    <tealui-date-picker
      class="tw-z-50 tw-relative"
      [range]="wrapper.data.range"
      [minDate]="wrapper.data.minDate"
      [maxDate]="wrapper.data.maxDate"
      [maxGranularity]="wrapper.data.maxGranularity"
      [value]="wrapper.data.selected()"
      (valueChange)="wrapper.data.selectionChanged($event)"
    />
  `,
  host: {
    class: 'tw-w-full',
  },
})
class TealUIDatePopoverComponent {
  protected wrapper = inject<PopoverData<DatePopoverData>>(POPOVER_DATA);
  protected loading = computed(() => this.wrapper.data.loading() === true);
}

@Component({
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'tealui-date-input',
  template: `
    <tealui-popover
      width="md"
      height="md"
      [disabled]="attrAriaDisabled()"
      [contentClass]="contentClass"
      [contentData]="_popoverData()"
      (openChange)="popoverOpenChange($event)"
    >
      <div [class]="classes()">
        @if (leading()) {
          <span class="tw-ml-1 tw-pl-1 tw-select-none">{{ leading() }}</span>
        }
        @if (leadingIcon()) {
          <ng-icon class="tw-ml-1 tw-pl-1 tw-select-none" [name]="leadingIcon()" />
        }
        <input
          #inputEl
          role="input"
          tabindex="0"
          type="text"
          [class]="inputClasses()"
          [attr.name]="name()"
          [attr.disabled]="attrAriaDisabled()"
          [attr.aria-disabled]="attrAriaDisabled()"
          [attr.formControlName]="formControlName()"
          [attr.placeholder]="placeholder()"
          [attr.aria-invalid]="attrAriaInvalid()"
          [attr.aria-errormessage]="attrAriaErrorMessage()"
          (blur)="formatInput($event)"
          (input)="onInput()"
          (keydown.enter)="formatInput($event)"
        />
        <div class="tw-inline">
          <tealui-button
            class="tw-z-40 tw-relative"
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
        @if (label() && !ghost()) {
          <label [class]="labelClasses()">{{ label() }}{{ required() ? ' *' : '' }}</label>
        }
      </div>
    </tealui-popover>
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
  imports: [CommonModule, NgIcon, TealUIButtonComponent, TealUIPopoverComponent, ReactiveFormsModule],
  viewProviders: [provideIcons()],
  providers: [TEALUI_INPUT_VALUE_ACCESSOR],
})
export class TealUIDateInputComponent implements ControlValueAccessor, AfterViewInit {
  contentClass = TealUIDatePopoverComponent;

  @ViewChild('inputEl') inputRef: ElementRef<HTMLInputElement>;

  protected inputValue = '';

  /** The internal name of the input, often used in form submissions. */
  name = input<string | undefined>(undefined);

  /** The unique ID of the input, useful for associating with a label. */
  id = input<string | undefined>(undefined);

  /** The visible label for the input – can be a number or string. */
  label = input<string>();

  /** The current value of the input, bound to the model. */
  value = model<TealUIDateInputValue>();

  /** Used for Angular Reactive Forms to bind the field to a FormControl. */
  formControlName = input<string | undefined>(undefined);

  /** Indicates whether the field is required. */
  required = input<boolean>(false);

  /** Minimum allowed numeric value (for number inputs). */
  min = input<number | undefined>(undefined);

  /** Maximum allowed numeric value (for number inputs). */
  max = input<number | undefined>(undefined);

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
  background = input<DateInputProps['background'] | undefined>(undefined);

  range = input<boolean>(false);

  maxGranularity = input<DatePickerGranularity>(DatePickerGranularity.Day);

  minDate = input<Date>();

  maxDate = input<Date>();

  /** Emits when the input value changes. */
  changed = output<TealUIDateInputValue>();

  private _disabled = false;
  private _touched = false;
  private _open = false;
  protected canClear = signal(false);
  protected _onTouched = new EventEmitter();

  constructor() {
    effect(
      () => {
        let _value = this.value();
        _value =
          typeof _value === 'string' ? parseValue(_value, this.range(), this.maxGranularity()) : _value;
        const formatted = formatValue(_value, this.locale(), this.range(), this.maxGranularity());
        this.setInput(formatted);
      },
      {
        allowSignalWrites: true,
      },
    );

    this._onTouched.subscribe(() => (this._touched = true));
  }

  ngAfterViewInit(): void {
    this.checkClearable();
  }

  setInput(value: string) {
    this.inputRef.nativeElement.value = value;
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
    if (this._touched !== true) return false;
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
    }),
  );

  inputClasses = computed(() => inputVariance());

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

  // Clearable
  checkClearable() {
    const hasValue = this.inputRef?.nativeElement.value.length > 0;
    const isDisabled = this.disabled() || this._disabled;
    const isClearable = this.clearable();
    const open = this._open;
    this.canClear.update(() => hasValue && open && !isDisabled && isClearable);
  }

  clear() {
    if (!this.canClear()) return;
    this.setInput('');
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
    this._touched = true;
  }

  // Format
  formatInput(e: Event) {
    const target = e.target as HTMLInputElement;
    const value =
      target.value === '' ? new Date() : parseValue(target.value, this.range(), this.maxGranularity());
    const formatted = formatValue(value, this.locale(), this.range(), this.maxGranularity());
    this.setInput(formatted);
    this._onTouched.emit();
  }

  // Popover
  protected _popoverData = computed<DatePopoverData>(() => ({
    loading: signal(false),
    range: this.range(),
    selected: this.value,
    minDate: this.minDate(),
    maxDate: this.maxDate(),
    maxGranularity: this.maxGranularity(),
    selectionChanged: (selected: TealUIDateInputValue) => {
      this.value.set(selected);
      this._touched = true;
    },
  }));

  popoverOpenChange(e) {
    this._open = e;
    this.checkClearable();

    if (e === false && this._touched === true) {
      this.changed.emit(this.value());
    } else if (e === true && this.inputRef?.nativeElement) {
      this.inputRef.nativeElement.focus();
    }
  }
}
