import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, HostBinding, input } from '@angular/core';
import { cva, VariantProps } from 'class-variance-authority';

const buttonGroup = cva(['tealui-button-group', 'tw-block tw-h-fit', ''], {
  variants: {
    width: {
      full: ['tw-flex tw-justify-start'],
      fill: ['tw-flex tw-justify-stretch'],
      auto: ['*:!tw-inline-flex *:!tw-h-full tw-w-fit *:!tw-px-1.5'],
    },
    color: {
      primary: ['tw-border-teal-850'],
      danger: ['tw-border-teal-tomato-700'],
      warning: ['tw-border-banana-600'],
      grey: ['tw-border-teal-grey-500'],
      transparent: ['tw-border-transparent'],
    },
    border: {
      none: ['tw-border-0'],
      top: ['tw-border-t tw-border-l-0 tw-border-r-0 tw-border-b-0'],
      bottom: ['tw-border-b tw-border-l-0 tw-border-r-0 tw-border-t-0 *:!tw-bg-transparent *:!tw-border-t'],
      all: ['tw-border tw-rounded-lg tw-p-0.5'],
    },
    spacing: {
      none: ['tw-gap-x-0 tw-space-x-0'],
      small: ['tw-gap-x-1 tw-space-x-1'],
      medium: ['tw-gap-x-2 tw-space-x-2'],
      large: ['tw-gap-x-4 tw-space-x-4'],
    },
  },
  compoundVariants: [
    {
      border: ['all', 'top', 'bottom'],
      class: 'tw-border-solid',
    },
    {
      border: ['none'],
      class: '',
    },
  ],
  defaultVariants: {
    color: 'grey',
    spacing: 'none',
    border: 'none',
    width: 'auto',
  },
});

export type ButtonGroupProps = VariantProps<typeof buttonGroup>;

@Component({
  selector: 'tealui-button-group',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `<ng-content></ng-content>`,
})
export class TealUIButtonGroupComponent {
  /**
   * The border of the button group.
   * @default "none"
   */
  border = input<ButtonGroupProps['border']>('none');

  /**
   * The color of the button group border.
   * @default "ghost"
   */
  color = input<ButtonGroupProps['color']>('grey');

  /**
   * The width of the button group.
   * @default "full"
   */
  width = input<ButtonGroupProps['width']>('auto');

  /**
   * The spacing between the buttons.
   * @required
   * @default "none"
   */
  spacing = input<ButtonGroupProps['spacing']>('none');

  /**
   * Gets the classes for the button.
   */
  @HostBinding('class') get classes(): string {
    return buttonGroup({
      width: this.width(),
      border: this.border(),
      color: this.color(),
      spacing: this.spacing(),
    });
  }
}
