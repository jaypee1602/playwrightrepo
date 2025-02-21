import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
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
  selector: 'teal-button',
  standalone: true,
  templateUrl: 'button.component.html',
  styleUrls: ['./button.scss'],
  imports: [CommonModule, NgIcon],
  viewProviders: [provideIcons({ ...baselineIcons })],
})

export class ButtonComponent {

  /**
   *
   * @required
   * @default "primary"
   */
  @Input()
  public color: ButtonProps["color"] = "primary";

  /**
   * 
   * @required
   * @default "medium"
   */
  @Input()
  public size: ButtonProps["size"] = "medium";

  /**
   * 
   * @optional
   */
  @Input()
  public disabled: boolean = false;

  /**
   * 
   * @required
   * @default "button"
   */
  @Input()
  public type: "button" | "submit" | "reset" = "button";

  /**
   * Button contents
   *
   * @required
   */
  @Input()
  public text;

  /**
   * Button icon leading
   *
   * @optional
   */
  @Input()
  public icon?: string;

  /**
   * Button icon trailing
   *
   * @optional
   */
  @Input()
  public trailingIcon?: string;

  @Output()
  public onClick = new EventEmitter<Event>();

  @Output()
  public onKeyUp = new EventEmitter<Event>();

  /**
   * Gets the classes for the button.
   */
  public get classes(): string[] {
    return [
      "btn", "teal-button",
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
  private get iconOnly() {
    return !this.text && (this.icon || this.trailingIcon);
  }

  /**
   * Determines if the button has text.
   */
  private get hasText() {
    return this.text ?? "".length > 0
  }
}
