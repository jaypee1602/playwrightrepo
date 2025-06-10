import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  EventEmitter,
  forwardRef,
  inject,
  input,
  model,
  OnChanges,
  OnInit,
  output,
  Provider,
  Signal,
  signal,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { NgIcon } from '@ng-icons/core';
import { provideIcons } from '../../../common/provide-icons';
import { TealUIButtonComponent } from '../../atomic/button/button.component';
import {
  POPOVER_DATA,
  PopoverData,
  PopoverPanelProps,
  TealUIPopoverComponent,
} from '../../atomic/popover/popover.component';
import { TealUISkeletonComponent } from '../../atomic/skeleton/skeleton.component';
import {
  clearVariance,
  hintVariance,
  hostVariance,
  inputVariance,
  labelVariance,
  SelectProps,
} from './select.variance';

export interface TealUISelectOption {
  // The value of the option, used for binding and selection.
  value: string;
  // The display text of the option.
  text: string;
  // Optional label for the option, displayed in front of the text.
  label?: string;
  // disable the option
  disabled?: boolean;
  // highlights the option
  highlightColor?: string;
}

const TEALUI_SELECT_VALUE_ACCESSOR: Provider = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => TealUISelectComponent),
  multi: true,
};

interface SelectPopoverData {
  loading: Signal<boolean>;
  multiple: boolean;
  noEntries?: string;
  checkmark: string | boolean;
  options: Signal<TealUISelectOption[]>;
  selected: Signal<TealUISelectOption['value'][]>;
  selectionChanged: (selected: TealUISelectOption['value'][]) => void;
}

@Component({
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    NgIcon,
    TealUIButtonComponent,
    TealUIPopoverComponent,
    TealUISkeletonComponent,
    ReactiveFormsModule,
  ],
  template: `
    <div
      class="tw-gap-1 tw-flex tw-flex-col tw-max-h-44 tw-overflow-y-auto tw-w-full"
      id="search-results"
      role="listbox"
    >
      @if (loading()) {
        @for (i of [0, 1, 2, 3, 4]; track i) {
          <li><tealui-skeleton /></li>
        }
      } @else {
        @for (option of options(); track option.value) {
          <tealui-button
            class="!tw-w-full !tw-justify-stretch"
            color="primary"
            ghost="true"
            [role]="'option'"
            [icon]="checkIcon(option)"
            [selected]="isSelected(option)"
            [attr.selected]="attrSelected(option)"
            [attr.aria-selected]="attrAriaSelected(option)"
            [disabled]="option.disabled"
            [attr.disabled]="attrAriaDisabled(option)"
            [attr.aria-disabled]="attrAriaDisabled(option)"
            (click)="toggleOption(option)"
          >
            <div class="tw-flex tw-items-center tw-gap-2">
              @if (withLabel()) {
                <span class="option-label">{{ option.label }}</span>
              }
              <span>{{ option.text }}</span>
            </div>
          </tealui-button>
        } @empty {
          <tealui-button
            class="!tw-w-[unset] !tw-justify-center"
            color="primary"
            ghost="true"
            disabled="true"
            aria-label="No options available"
          >
            {{ wrapper.data.noEntries ?? 'No entries found' }}
          </tealui-button>
        }
      }
    </div>
  `,
  host: {
    class: 'tw-w-full',
  },
})
class TealUISelectPopoverComponent {
  protected wrapper = inject<PopoverData<SelectPopoverData>>(POPOVER_DATA);
  protected loading = computed(() => this.wrapper.data.loading() === true);
  protected options = computed(() => this.wrapper.data.options());

  protected withLabel = computed(() => {
    const options = this.wrapper.data.options();
    return options.some((option) => option.label);
  });

  isSelected(option: TealUISelectOption) {
    const selected = this.wrapper.data.selected();
    return selected.includes(option.value);
  }

  toggleOption(option: TealUISelectOption) {
    if (this.wrapper.data.multiple) {
      const selected = this.wrapper.data.selected();
      const index = selected.indexOf(option.value);
      if (index === -1) {
        selected.push(option.value);
      } else {
        selected.splice(index, 1);
      }
      this.wrapper.data.selectionChanged(selected);
    } else {
      this.wrapper.data.selectionChanged([option.value]);
      this.wrapper.closePopover();
    }
  }

  checkIcon = (option: TealUISelectOption) => {
    if (!this.wrapper.data.checkmark || this.wrapper.data.checkmark === 'false') {
      return null;
    } else if (this.isSelected(option)) {
      return this.wrapper.data.checkmark;
    } else {
      return 'empty';
    }
  };

  attrDisabled = (option: TealUISelectOption) => (option.disabled ? true : null);
  attrAriaDisabled = (option: TealUISelectOption) => (option.disabled ? true : null);
  attrSelected = (option: TealUISelectOption) => (this.isSelected(option) ? true : null);
  attrAriaSelected = (option: TealUISelectOption) => (this.isSelected(option) ? true : null);
}

@Component({
  selector: 'tealui-select',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    NgIcon,
    TealUIButtonComponent,
    TealUIPopoverComponent,
    TealUISkeletonComponent,
    ReactiveFormsModule,
  ],
  viewProviders: [provideIcons()],
  providers: [TEALUI_SELECT_VALUE_ACCESSOR],
  template: `
    <tealui-popover
      [disabled]="attrAriaDisabled()"
      [width]="popoverWidth()"
      [contentClass]="contentClass"
      [contentData]="_popoverData()"
      (openChange)="popoverOpenChange($event)"
    >
      <div tabindex="0" [class]="classes()" (click)="focus($event)" (keypress.enter)="focus($event)">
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
          autocomplete="off"
          [class]="inputClasses()"
          [attr.name]="name()"
          [attr.disabled]="attrAriaDisabled()"
          [attr.aria-disabled]="attrAriaDisabled()"
          [attr.readonly]="attrReadonly()"
          [attr.formControlName]="formControlName()"
          [attr.placeholder]="placeholder()"
          [attr.aria-invalid]="attrAriaInvalid()"
          [attr.aria-errormessage]="attrAriaErrorMessage()"
          (input)="onInput($event.target.value)"
        />

        <div class="tw-inline">
          <tealui-button
            name="clear"
            tabindex="0"
            size="small"
            icon="monoClose"
            ghost="true"
            aria-label="clear"
            [class]="clearClasses()"
            (click)="clear($event)"
          />
        </div>

        @if (!attrAriaDisabled()) {
          <ng-icon class="tw-mr-2 tw-pr-1 tw-select-none" name="monoChevronDown" />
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
    class: 'tw-relative tw-flex tw-flex-col tw-bg-inherit',
  },
})
export class TealUISelectComponent implements ControlValueAccessor, OnInit, AfterViewInit, OnChanges {
  contentClass = TealUISelectPopoverComponent;

  @ViewChild('inputEl') inputRef: ElementRef<HTMLInputElement>;

  /** The internal name of the input, often used in form submissions. */
  name = input<string | undefined>(undefined);

  /** The visible label for the input – can be a string or number. */
  label = input<string>();

  /** The placeholder text shown when no value is selected or entered. */
  placeholder = input<string | undefined>(undefined);

  /** The current selected value (bound to the model). */
  value = model<TealUISelectOption['value'] | TealUISelectOption['value'][]>();

  /** Marks the input as required. */
  required = input<boolean>(false);

  /** Unique ID for the input element, useful for accessibility or targeting. */
  id = input<string | undefined>(undefined);

  /** Used for Angular Reactive Forms to bind the field to a FormControl. */
  formControlName = input<string | undefined>(undefined);

  /** Disables the input when set to true. */
  disabled = input<boolean>(false);

  /** Indicates if the input is in a loading state. */
  loading = input<boolean>(false);

  /** Enables a clear/reset button inside the input. */
  clearable = input<boolean>(true);

  /** Applies a transparent (ghost) style to the input. */
  ghost = input<boolean>(false);

  /** Indicates an error state. Can be a boolean or error message. */
  error = input<boolean | string>(false);

  /** Text or icon shown before the input content. */
  leading = input<string | undefined>(undefined);

  /** Icon displayed on the left side of the input. */
  leadingIcon = input<string | undefined>(undefined);

  /** Optional helper text shown below the input. */
  hint = input<string | undefined>(undefined);

  /** Additional CSS class names for styling the input. */
  class = input<string | undefined>(undefined);

  /** Background style variant (e.g., 'default', 'muted', etc.). */
  background = input<SelectProps['background'] | undefined>(undefined);

  /** If true, enables the search input in the select dropdown. */
  searchable = input<boolean>(false);

  /** Placeholder shown inside the search field of the select. */
  searchPlaceholder = input<string>('Search...');

  /** Message shown when no search results are found. */
  searchNoEntries = input<string>('No entries found');

  /** Enables multi-selection of options. */
  multiple = input<boolean>(false);

  /** The icon used for the checkmark in the select options. */
  checkmark = input<string | boolean>('monoCheck');

  /** The width of the popover. */
  popoverWidth = input<PopoverPanelProps['width']>('auto');

  /** Array of selectable options in the dropdown. */
  options = input<TealUISelectOption[]>([]);
  displayOptions = input<TealUISelectOption[]>([]);

  /** Custom display logic for selected items (used in multi-select). */
  cut = input<(items: TealUISelectOption[]) => string>((items) => items.map((item) => item?.text).join(', '));

  /** Search */
  search = input<(query: string) => Promise<TealUISelectOption[]>>(async (query) => {
    const lq = query.toLowerCase();
    const opts = this.options();
    return opts.filter((option) => {
      const text = option.text.toLowerCase();
      const value = option.value?.toLowerCase();
      return text.includes(lq) || value.includes(lq);
    });
  });

  /** Emits when the input value changes. */
  changed = output<TealUISelectOption['value'] | TealUISelectOption['value'][]>();

  private _disabled = false;
  private _touched = false;
  protected canClear = signal(false);
  protected _onTouched = new EventEmitter();

  private _selected = signal<TealUISelectOption['value'][]>(null);

  ngAfterViewInit(): void {
    this.checkClearable();
    this.updateSelected(this._selected() ?? this.value());
  }

  ngOnInit() {
    this._onTouched.subscribe(() => {
      this._touched = true;
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    const keys = Object.keys(changes);
    if (keys.includes('options') || keys.includes('value')) {
      this.updateSelected(keys.includes('value') ? changes.value?.currentValue : this.value());
    }
  }

  updateSelected(value: TealUISelectOption['value'] | TealUISelectOption['value'][]) {
    this.setSelected(Array.isArray(value) ? value : [value]);
  }

  setSelected(value: TealUISelectOption['value'][]) {
    const sorted = value ? value.sort((a, b) => (a > b ? 1 : -1)) : value;
    this._selected.set(sorted);
    this.checkClearable();
    this.displaySelected(value);
  }

  displaySelected(_selected: TealUISelectOption['value'][]) {
    const _cut = this.cut();
    const _options = this.options() ?? [];
    const _selectedOptions = (_selected ?? []).map((value) =>
      _options.find((option) => {
        return (option.value ?? '').toString() === (value ?? '').toString();
      }),
    );
    const prepared = _cut(_selectedOptions);
    if (this.inputRef?.nativeElement) this.inputRef.nativeElement.value = prepared;
  }

  // Classes
  classes = computed(() =>
    hostVariance({
      class: this.class() ?? '',
      background: this.background(),
      error: this.hasError() ?? false,
      ghost: this.ghost() ?? false,
      disabled: this.attrDisabled() ?? false,
    }),
  );

  inputClasses = computed(() => inputVariance());

  clearClasses = computed(() =>
    clearVariance({
      canClear: this.canClear(),
      hideClear: this.clearable() !== true,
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

  // Disabled
  attrDisabled = computed(() => (this.disabled() || this._disabled ? true : null));
  attrReadonly = computed(() => (this.disabled() || this._disabled || !this.searchable() ? true : null));

  // Aria
  attrAriaDisabled = computed(() => (this.disabled() || this._disabled ? true : null));
  attrAriaInvalid = computed(() => (this.hasError() ? true : null));
  attrAriaErrorMessage = computed(() => (this.hasError() ? this.errorMessage() : null));

  // Clearable
  checkClearable() {
    const hasValue = this._selected()?.length > 0;
    const isDisabled = this.disabled() || this._disabled;
    const isClearable = this.clearable();
    this.canClear.set(hasValue && !isDisabled && isClearable);
  }

  clear(e) {
    if (!this.canClear()) return;
    e.preventDefault();
    e.stopPropagation();
    this.setSelected([]);
    if (this.multiple()) {
      this.changed.emit([]);
    } else {
      this.changed.emit(null);
    }
  }

  // Reactive Forms
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  writeValue(obj: any): void {
    if (obj) {
      this.setSelected(Array.isArray(obj) ? obj : [obj]);
    } else {
      this.setSelected([]);
    }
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

  // Focus
  focus(e) {
    if (this.inputRef?.nativeElement && !this.disabled && this.searchable) {
      this.inputRef.nativeElement.focus();
      e.stopPropagation();
    }
  }

  // Popover
  protected _popoverData = computed<SelectPopoverData>(() => ({
    // ...this.popoverData(),
    multiple: this.multiple(),
    loading: this.loading,
    checkmark: this.checkmark(),
    options: this.displayedOptions,
    selected: this._selected,
    noEntries: this.searchNoEntries(),
    selectionChanged: (selected: TealUISelectOption['value'][]) => {
      debugger;
      this.setSelected(selected);
      this._touched = true;
    },
  }));

  popoverOpenChange(e) {
    if (e === false && this._touched === true) {
      debugger;
      const selected = this._selected();
      if (this.multiple()) {
        this.changed.emit(selected);
      } else {
        this.changed.emit(selected.length > 0 ? selected[0] : null);
      }
    } else if (e === true && this.searchable() && this.inputRef?.nativeElement) {
      this.inputRef.nativeElement.value = '';
      this.inputRef.nativeElement.focus();
    }
  }

  // Filter
  private query = signal<string>('');

  displayedOptions = computed(() => {
    const search = (this.query() ?? '').toLowerCase();
    if (search.length > 0) {
      return this.options().filter((option) => {
        const text = (option.text ?? '').toString().toLowerCase();
        const value = (option.value ?? '').toString().toLowerCase();
        const label = (option.label ?? '').toString().toLowerCase();
        return text.includes(search) || value.includes(search) || label.includes(search);
      });
    } else {
      return this.options();
    }
  });

  onInput(value: string) {
    this.query.set(value);
  }
}
