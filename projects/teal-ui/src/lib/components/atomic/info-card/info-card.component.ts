import { CommonModule } from '@angular/common';
import { Component, EventEmitter, HostBinding, Input, Output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { cva, VariantProps } from "class-variance-authority";

import * as baselineIcons from '@ng-icons/material-icons/baseline';

const infoCard = cva(["info-card", "tealui-info-card"], {
  variants: {
    color: {
      primary: ["primary"],
      // secondary: ["secondary"],
      // danger: ["danger"],
      // warning: ["warning"],
      // ghost: ["ghost"],
    },
    size: {
      small: ["small"],
      medium: ["medium"],
      large: ["large"],
    },
    iconOnly: {
      false: null,
      true: ["icon-only"],
    }
  },
  defaultVariants: {
    color: "primary",
    size: "medium",
  },
});

export type InfoCardProps = VariantProps<typeof infoCard>;

@Component({
  selector: 'tealui-info-card',
  standalone: true,
  templateUrl: 'info-card.component.html',
  styleUrls: ['./info-card.scss'],
  imports: [CommonModule, NgIcon],
  viewProviders: [provideIcons({ ...baselineIcons })],
})
export class TealUIInfoCardComponent {

  /**
   *
   * @required
   * @default "primary"
   */
  @Input()
  color: InfoCardProps["color"] = "primary";

  /**
   * 
   * @required
   * @default "medium"
   */
  @Input()
  size: InfoCardProps["size"] = "medium";

  /**
   * 
   * @optional
   */
  @Input()
  disabled: boolean = false;

  /**
   * Button contents
   *
   * @required
   */
  @Input()
  text?: string;

  /**
   * Button contents
   *
   * @optional
   */
  @Input()
  label?: string;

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

  /**
   * Gets the classes for the button.
   */
  @HostBinding('class') get classes(): string {
    return infoCard({
      color: this.color,
      size: this.size,
      iconOnly: this.iconOnly,
    });
  }

  /**
   * Determines if the button is an icon-only button.
   * 
   * @returns `true` if the button has no text and either a leading or trailing icon; otherwise, `false`.
   */
  protected get iconOnly(): boolean {
    return !this.text && !this.label && (!!this.icon || !!this.trailingIcon);
  }

  /**
   * Determines if the button has text.
   */
  protected get hasText() {
    return (this.text ?? "").length > 0
  }

  /**
 * Determines if the button has text.
 */
  protected get hasLabel() {
    return (this.label ?? "").length > 0
  }

}
