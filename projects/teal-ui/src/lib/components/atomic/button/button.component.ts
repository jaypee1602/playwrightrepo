import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { cva, VariantProps } from "class-variance-authority";

import * as baselineIcons from '@ng-icons/material-icons/baseline';

const button = cva(["font-semibold", "border", "rounded"], {
  variants: {
    color: {
      primary: ["primary"],
      secondary: ["secondary"],
      danger: ["danger"],
      warning: ["warning"],
      ghost: ["ghost"],
    },
    size: {
      small: ["small"],
      medium: ["medium"],
      large: ["large"],
    },
    disabled: {
      false: null,
      true: [],
    },
  },
  defaultVariants: {
    color: "primary",
    size: "medium",
    disabled: false,
  },
});

export type ButtonProps = VariantProps<typeof button>;

@Component({
  selector: 'tealui-button',
  standalone: true,
  templateUrl: 'button.component.html',
  styleUrls: ['./button.scss'],
  imports: [CommonModule, NgIcon],
  viewProviders: [provideIcons({ ...baselineIcons })],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TealUIButtonComponent {

  /**
   *
   * @required
   * @default "primary"
   */
  @Input()
  color: ButtonProps["color"] = "primary";

  /**
   * 
   * @required
   * @default "medium"
   */
  @Input()
  size: ButtonProps["size"] = "medium";

  /**
   * 
   * @optional
   */
  @Input()
  disabled: boolean = false;

  /**
   * 
   * @required
   * @default "button"
   */
  @Input()
  type: "button" | "submit" | "reset" = "button";

  /**
   * Button contents
   *
   * @required
   */
  @Input()
  text;

  /**
   * Button icon leading
   *
   * @optional
   */
  @Input()
  icon?: string;

  /**
   * Button icon trailing
   *
   * @optional
   */
  @Input()
  trailingIcon?: string;

  @Output()
  onClick = new EventEmitter<Event>();

  /**
   * Gets the classes for the button.
   */
  get classes(): string[] {
    return [
      "btn", "tealui-button",
      button({
        color: this.color,
        size: this.size,
        disabled: this.disabled,
      }),
      this.iconOnly ? "icon-only" : "",
    ];
  }

  /**
   * Determines if the button is an icon-only button.
   * 
   * @returns `true` if the button has no text and either a leading or trailing icon; otherwise, `false`.
   */
  protected get iconOnly() {
    return !this.text && (this.icon || this.trailingIcon);
  }

  /**
   * Determines if the button has text.
   */
  protected get hasText() {
    return this.text ?? "".length > 0
  }

  /**
   * Handles the click event 
   * @param event {Event} The click event
   */
  protected handleClick(event: Event): void {
    if (this.disabled !== true) {
      this.onClick.emit(event);
    }
  }

}
