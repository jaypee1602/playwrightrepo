import {
  Component,
  ElementRef,
  EventEmitter,
  HostBinding,
  HostListener,
  inject,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { cva, VariantProps } from 'class-variance-authority';
import { CommonModule } from '@angular/common';
import { matKeyboardArrowDown } from '@ng-icons/material-icons/baseline';
import { TealUISkeletonComponent } from '../skeleton/skeleton.component';

const select = cva(['tealui-select'], {
  variants: {
    color: {
      primary: ['primary'],
      danger: ['danger'],
      warning: ['warning'],
    },
    disabled: {
      false: null,
      true: 'disabled',
    },
    direction: {
      up: 'up',
      down: 'down',
    },
    searchable: {
      false: null,
      true: ['searchable'],
    },
    ghost: {
      false: null,
      true: ['ghost'],
    },
    dropdownVisible: {
      false: null,
      true: ['dropdown-visible'],
    },
    width: {
      auto: ['width-auto'],
      full: ['width-full'],
    },
  },
  defaultVariants: {
    color: 'primary',
    disabled: false,
    direction: 'down',
    width: 'auto',
  },
});

const selectItem = cva(['tealui-select-item'], {
  variants: {
    selected: {
      true: 'active',
      false: null,
    },
    disabled: {
      false: null,
      true: 'disabled',
    },
    hasHighlight: {
      false: null,
      true: 'has-highlight',
    },
    hasLabel: {
      false: null,
      true: 'has-label',
    },
  },
  defaultVariants: {
    selected: false,
    disabled: false,
    hasHighlight: false,
    hasLabel: false,
  },
});

const input = cva(['tealui-select-input'], {
  variants: {},
  defaultVariants: {},
});

export type SelectProps = VariantProps<typeof select>;

export interface TealUISelectOption {
  value: string;
  text: string;
  label?: string;
  disabled?: boolean;
  highlightColor?: string;
}

@Component({
  selector: 'tealui-select',
  standalone: true,
  templateUrl: './select.component.html',
  styleUrls: ['./select.scss'],
  imports: [CommonModule, NgIcon, TealUISkeletonComponent],
  viewProviders: [provideIcons({ matKeyboardArrowDown })],
})
export class TealUISelectComponent {
  private elementRef = inject(ElementRef);

  isDropdownVisible = false;
  selected: TealUISelectOption['value'][] = [];
  values: TealUISelectOption['value'][] = [];
  searchTerm = '';

  @ViewChild('searchInput', { static: false })
  protected searchInput: ElementRef<HTMLInputElement>;

  @ViewChild('dropdown', { static: false })
  protected dropdown: ElementRef<HTMLUListElement>;

  @Input()
  width: SelectProps['width'] = 'auto';

  /**
   * Enables the search input.
   * @default false
   */
  @Input()
  searchable = false;

  /**
   * The search placeholder.
   * @default "Search..."
   */
  @Input()
  searchPlaceholder = 'Search...';

  /**
   * The message displayed when no entries are found.
   * @default "No entries found"
   */
  @Input()
  searchNoEntries = 'No entries found';

  /**
   * The color of the select.
   * @default "primary"
   */
  @Input()
  color: SelectProps['color'] = 'primary';

  /**
   * The direction of the dropdown.
   * @default "down"
   */
  @Input()
  direction: SelectProps['direction'] = 'down';

  /*
   * Displays the select in a ghost style with a transparent background and no border
   */
  @Input()
  ghost: SelectProps['ghost'] = false;

  /**
   * The name of the select.
   */
  @Input()
  name: string;

  /**
   * Displayed above the select.
   */
  @Input()
  label?: string;

  /**
   * Displayed when no value is selected.
   */
  @Input()
  placeholder: string;

  /**
   * The value of the select.
   */
  @Input() set value(value: TealUISelectOption['value'] | TealUISelectOption['value'][]) {
    this.selected = Array.isArray(value) ? value : [value];
    this.values = this.selected;
  }

  /**
   * The options for the select.
   */
  @Input()
  options: TealUISelectOption[] = [];

  /**
   * User can select multiple options.
   */
  @Input()
  multiple = false;

  /**
   * Displays only the the cutted text instead of the selected options.
   * @example
   * cut: items => items.map(item => item.text).join(', ');
   * @example
   * cut: items => items.length > 1 ? items.length + ' selected' : items[0].text;
   */
  @Input()
  cut: (items: TealUISelectOption[]) => string = (items) => items.map((item) => item.text).join(', ');

  /**
   * Disables the select
   */
  @Input() disabled = false;

  /**
   * Emits the selected values when the selection changes.
   */
  @Output()
  onSelectionChanged = new EventEmitter<TealUISelectOption['value'][]>();

  /**
   * The class for the select.
   */
  @Input()
  class?: string;

  @Input()
  loading?: boolean = false;

  /**
   * Gets the classes for the select.
   */
  @HostBinding('class') protected get classes(): string {
    return [
      select({
        color: this.color,
        disabled: this.disabled,
        direction: this.direction,
        ghost: this.ghost,
        searchable: this.searchable,
        dropdownVisible: this.isDropdownVisible,
        width: this.width,
      }),
      this.class ?? '',
    ].join(' ');
  }

  protected itemClasses(item: TealUISelectOption) {
    return selectItem({
      selected: this.active(item),
      disabled: item.disabled,
      hasHighlight: !!item.highlightColor,
      hasLabel: !!item.label,
    });
  }

  protected itemClassesEmpty() {
    return selectItem({
      selected: false,
      disabled: true,
      hasHighlight: false,
    });
  }

  protected inputClasses() {
    return input({});
  }
  s;
  protected highlightStyle(item: TealUISelectOption) {
    return item.highlightColor ? `background-color: ${item.highlightColor}` : '';
  }

  /**
   * Checks if the item is selected.
   * @param item {TealUISelectOption} The item to check.
   * @returns {boolean} True if the item is selected.
   */
  protected active(item: TealUISelectOption) {
    return this.selected.includes(item.value);
  }

  @HostListener('document:mousedown', ['$event'])
  protected onWindowClick(event: MouseEvent) {
    const isOutsideClick = !this.elementRef.nativeElement.contains(event.target);
    const isDropdownVisible = this.isDropdownVisible;

    // close the dropdown if the user clicks outside of the select and the dropdown is visible
    if (isOutsideClick && isDropdownVisible) {
      this.close();
    }
  }

  /**
   * Toggles the dropdown.
   */
  protected toggle(e: MouseEvent) {
    e.stopPropagation();

    if (!this.disabled) {
      if (this.isDropdownVisible) {
        this.close();
      } else {
        this.open(e);
      }
    }
  }

  /**
   * Closes the dropdown and emits the selection change.
   */
  protected close() {
    this.isDropdownVisible = false;

    // clean search
    this.searchTerm = '';

    // Emit the selection change if the selection has changed
    const isEnabled = !this.disabled;
    const isChanged = JSON.stringify(this.selected) !== JSON.stringify(this.values);
    const emit = isEnabled && isChanged;

    if (emit) {
      this.onSelectionChanged.emit(this.selected);
    }
  }

  /**
   * Opens the dropdown.
   */
  protected open(e: MouseEvent) {
    e.stopPropagation();

    if (this.disabled === true) {
      return;
    }

    this.isDropdownVisible = true;

    setTimeout(() => {
      const items = this.dropdown?.nativeElement.querySelectorAll('[active=true]');
      if (items.length > 0) {
        const parentRect = this.dropdown?.nativeElement.getBoundingClientRect();
        const elementRect = items[0].getBoundingClientRect();
        this.dropdown?.nativeElement.scrollTo({ top: elementRect.top - parentRect.top - 10 });
      }
    });

    if (this.searchable) {
      setTimeout(() => {
        this.searchInput?.nativeElement.focus();
      });
    }
  }

  /**
   * Gets the text to display in the select.
   */
  protected get text() {
    // | Searchable | Open | Search Term Empty | Options selected | Value                       |
    // |------------|------|-------------------|------------------|-----------------------------|
    // | Yes        | Yes  | Yes               | *                | this.searchablePlaceholder      |
    // | Yes        | Yes  | No                | *                | this.searchableTerm             |
    // | Yes        | No   | *                 | No               | this.placeholder            |
    // | No         | Yes  | *                 | No               | this.placeholder            |
    // | No         | No   | *                 | No               | this.placeholder            |
    // | Yes        | No   | *                 | Yes              | this.selectedOptionsString  |
    // | No         | *    | *                 | Yes              | this.selectedOptionsString  |
    // | No         | *    | *                 | Yes              | this.selectedOptionsString  |

    if (this.searchable && this.isDropdownVisible) {
      const hasSearchTerm = this.searchTerm && this.searchTerm.trim().length > 0;
      return hasSearchTerm ? this.searchTerm : this.searchPlaceholder;
    }

    if (this.selectedOptions?.length > 0) {
      return this.selectedOptionsString;
    }

    return this.placeholder ?? '';

    // const selectedOptions = (this.options ?? []).filter(option => this.selected.includes(option.value))
    // const _text = selectedOptions.map(option => option.text).join(', ')
    // return !_text || _text.length === 0 ? this.placeholder : _text
  }

  protected get selectedOptions() {
    if (!this.selected || !this.options || this.options.length === 0) {
      return [];
    }

    return this.options.filter((option) => this.selected.includes(option.value));
  }

  /**
   * Gets the selected options as a string unsing the cut function.
   * @returns {string} The selected options as a string.
   */
  protected get selectedOptionsString() {
    return this.cut(this.selectedOptions);
  }

  /**
   * Toggles the option.
   * @param option {TealUISelectOption} The option to toggle.
   */
  protected toggleOption(option: TealUISelectOption) {
    if (option.disabled) {
      return;
    }

    if (this.multiple) {
      if (this.selected.includes(option.value)) {
        this.selected = this.selected.filter((v) => v !== option.value);
      } else {
        this.selected = [...this.selected, option.value];
      }
    } else {
      this.selected = [option.value];
      this.close();
    }
  }

  /**
   * Filters the options based on the search term.
   */
  protected get filteredOptions() {
    if (!this.searchTerm) {
      return this.options;
    }

    return this.options.filter((option) =>
      `${option.text} ${option.label}`.toLowerCase().includes(this.searchTerm.toLowerCase()),
    );
  }

  /**
   * Handles the search input change.
   * @param event {Event} The input event.
   */
  protected handleSearch(event: Event) {
    const target = event.target as HTMLInputElement;
    this.searchTerm = target.value;
  }

  /**
   * Returns the disabled attribute value if the button is disabled.
   * @returns {boolean} `true` if the button is disabled; otherwise, `null`.
   */
  protected get _disabledAria() {
    return this.disabled ? true : null;
  }

  /**
   * Returns the disabled attribute value if the button is disabled.
   * @returns {boolean} `true` if the button is disabled; otherwise, `null`.
   */
  protected get _disabledAttribute() {
    return this.disabled ? true : null;
  }

  protected get _noSearchResults() {
    return (this.filteredOptions ?? []).length === 0;
  }

  protected get _inputReadonly() {
    return this.searchable !== true || this.disabled ? true : null;
  }
}
