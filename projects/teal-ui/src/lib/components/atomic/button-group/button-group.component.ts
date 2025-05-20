import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, HostBinding, Input } from '@angular/core';
import { cva, VariantProps } from 'class-variance-authority';

const buttonGroup = cva(['tealui-button-group'], {
  variants: {
    borderColor: {
      primary: ['button-group-border-primary'],
      danger: ['button-group-border-danger'],
      warning: ['button-group-border-warning'],
      ghost: ['button-group-border-ghost'],
      grey: ['button-group-border-grey'],
    },
    spacing: {
      none: ['space-0'],
      small: ['space-1'],
      medium: ['space-2'],
      large: ['space-3'],
    },
    padding: {
      none: [],
      small: ['tw-p-1'],
      medium: ['tw-p-2'],
      large: ['tw-p-4'],
    },
  },
  defaultVariants: {
    borderColor: 'ghost',
  },
});

export type ButtonGroupProps = VariantProps<typeof buttonGroup>;

@Component({
  selector: 'tealui-button-group',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./button-group.scss'],
  imports: [CommonModule],
  template: `<ng-content></ng-content>`,
})
export class TealUIButtonGroupComponent {
  /**
   * The color of the border around the button group.
   * @required
   * @default "ghost"
   */
  @Input()
  borderColor: ButtonGroupProps['borderColor'] = 'ghost';

  /**
   * The spacing between the buttons.
   * @required
   * @default "none"
   */
  @Input()
  spacing: ButtonGroupProps['spacing'] = 'none';

  /**
   * The padding to the buttons.
   * @required
   * @default "padding"
   */
  @Input()
  padding: ButtonGroupProps['padding'] = 'none';

  /**
   * Gets the classes for the button.
   */
  @HostBinding('class') get classes(): string {
    return buttonGroup({
      borderColor: this.borderColor,
      spacing: this.spacing,
      padding: this.padding,
    });
  }
}
