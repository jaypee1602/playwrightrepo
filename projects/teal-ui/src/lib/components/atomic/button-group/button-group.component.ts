import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { cva, VariantProps } from "class-variance-authority";

const buttonGroup = cva(["tealui-button-group"], {
  variants: {
    color: {
      primary: ["border-primary"],
      danger: ["border-danger"],
      warning: ["border-warning"],
      ghost: ["border-ghost"],
    },
    spacing: {
      none: ["space-0"],
      small: ["space-1"],
      medium: ["space-2"],
      large: ["space-3"],
    },
  },
  defaultVariants: {
    color: "ghost"
  },
});

export type ButtonGroupProps = VariantProps<typeof buttonGroup>;

@Component({
  selector: 'tealui-button-group',
  standalone: true,
  templateUrl: 'button-group.component.html',
  styleUrls: ['./button-group.scss'],
  imports: [CommonModule],
})
export class TealUIButtonGroupComponent {

  /**
   *
   * @required
   * @default "primary"
   */
  @Input()
  color: ButtonGroupProps["color"] = "primary";

  /**
   *
   * @required
   * @default "none"
   */
  @Input()
  spacing: ButtonGroupProps["spacing"] = "none";

  /**
   * Gets the classes for the button.
   */
  get classes(): string {
    return buttonGroup({
      color: this.color,
      spacing: this.spacing,
    });
  }

}
