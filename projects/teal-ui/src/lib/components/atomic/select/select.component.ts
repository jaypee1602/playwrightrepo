import { Component, ElementRef, EventEmitter, HostBinding, HostListener, inject, Input, Output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { cva, VariantProps } from "class-variance-authority";

import { CommonModule } from '@angular/common';
import * as baselineIcons from '@ng-icons/material-icons/baseline';

const select = cva(["tealui-select"], {
  variants: {
    color: {
      primary: ["primary"],
      danger: ["danger"],
      warning: ["warning"],
    },
    disabled: {
      false: null,
      true: "disabled",
    },
    direction: {
      up: "up",
      down: "down",
    },
    ghost: {
      false: null,
      true: ["ghost"],
    },
  },
  defaultVariants: {
    color: "primary",
    disabled: false,
    direction: "down",
  },
});

const selectItem = cva(["tealui-select-item"], {
  variants: {
    selected: {
      true: "active",
      false: null,
    },
    disabled: {
      false: null,
      true: "disabled",
    },
    hasHighlight: {
      false: null,
      true: "has-highlight"
    }
  },
  defaultVariants: {
    selected: false,
    disabled: false,
  },
});

export type SelectProps = VariantProps<typeof select>;

export type TealUISelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
  highlightColor?: string;
}

@Component({
  selector: 'tealui-select',
  standalone: true,
  templateUrl: './select.component.html',
  styleUrls: ['./select.scss'],
  imports: [CommonModule, NgIcon],
  viewProviders: [provideIcons({ ...baselineIcons })],
})
export class TealUISelectComponent {

  private elementRef = inject(ElementRef)

  isDropdownVisible = false;
  selected: TealUISelectOption["value"][] = [];
  values: TealUISelectOption["value"][] = [];

  /**
    * The color of the select.
    * @default "primary"
    */
  @Input()
  color: SelectProps["color"] = "primary";

  /**
   * The direction of the dropdown.
   * @default "down"
   */
  @Input()
  direction: SelectProps["direction"] = "down";

  /*
   * Displays the select in a ghost style with a transparent background and no border
   */
  @Input()
  ghost: SelectProps["ghost"] = false;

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
  @Input() set value(value: TealUISelectOption["value"] | TealUISelectOption["value"][]) {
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
  multiple: boolean = false;

  /**
   * Displays only the the cutted text instead of the selected options.
   * @example
   * cut: items => items.map(item => item.label).join(', ');
   * @example
   * cut: items => items.length > 1 ? items.length + ' selected' : items[0].label;
   */
  @Input()
  cut: (items: TealUISelectOption[]) => string = items => items.map(item => item.label).join(', ');

  /**
   * Disables the select
   */
  @Input() disabled: boolean = false;

  /**
   * Emits the selected values when the selection changes.
   */
  @Output()
  onSelectionChanged = new EventEmitter<TealUISelectOption["value"][]>();

  /**
 * The class for the select.
 */
  @Input()
  class?: string;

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
      }),
      this.class ?? ""
    ].join(" ");
  }

  protected itemClasses(item: TealUISelectOption) {
    return selectItem({
      selected: this.active(item),
      disabled: item.disabled,
      hasHighlight: !!item.highlightColor
    });
  }

  protected highlightStyle(item: TealUISelectOption) {
    return item.highlightColor ? `background-color: ${item.highlightColor}` : "";
  }

  /**
   * Checks if the item is selected.
   * @param item {TealUISelectOption} The item to check.
   * @returns {boolean} True if the item is selected.
   */
  protected active(item: TealUISelectOption) {
    return this.selected.includes(item.value);
  }

  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: MouseEvent) {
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
  protected toggle() {
    if (!this.disabled) {
      if (this.isDropdownVisible) {
        this.close()
      } else {
        this.open()
      }
    }
  }

  /**
   * Closes the dropdown and emits the selection change.
   */
  protected close() {
    this.isDropdownVisible = false;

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
  protected open() {
    this.isDropdownVisible = true;

    // // detect the direction of the dropdown and adjust the position
    // setTimeout(() => {
    //   const dropdown = this.elementRef.nativeElement.querySelector('.dropdown');
    //   if (dropdown) {
    //     const rect = dropdown.getBoundingClientRect();
    //     const top = rect.top;
    //     const bottom = window.innerHeight - rect.bottom;
    //     const isUp = top > bottom;
    //     this.direction = isUp ? "up" : "down";
    //   }
    // }, 0);
  }

  /**
   * Gets the text to display in the select.
   */
  protected get text() {
    const selectedOptions = (this.options ?? []).filter(option => this.selected.includes(option.value))
    const _text = selectedOptions.map(option => option.label).join(', ')
    return !_text || _text.length === 0 ? this.placeholder : _text
  }

  /**
   * Toggles the option.
   * @param option {TealUISelectOption} The option to toggle.
   */
  protected toggleOption(option: TealUISelectOption) {
    if (this.multiple) {
      if (this.selected.includes(option.value)) {
        this.selected = this.selected.filter(v => v !== option.value)
      } else {
        this.selected = [...this.selected, option.value]
      }
    } else {
      this.selected = [option.value];
      this.close();
    }
  }

}
