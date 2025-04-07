import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  Host,
  HostBinding,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { cva, VariantProps } from 'class-variance-authority';

import * as baselineIcons from '@ng-icons/material-icons/baseline';
import * as outlineIcons from '@ng-icons/material-icons/outline';

const button = cva(['tealui-button'], {
  variants: {
    active: {
      false: null,
      true: ['active'],
    },
    color: {
      primary: ['primary'],
      secondary: ['secondary'],
      danger: ['danger'],
      warning: ['warning'],
      outline: ['outline'],
    },
    size: {
      smallest: ['smallest'],
      small: ['small'],
      medium: ['medium'],
      large: ['large'],
      fill: ['fill'],
    },
    disabled: {
      false: null,
      true: [],
    },
    ghost: {
      false: null,
      true: ['ghost'],
    },
    round: {
      false: null,
      true: ['round'],
    },
  },
  defaultVariants: {
    color: 'primary',
    size: 'medium',
    disabled: false,
  },
});

export type ButtonProps = VariantProps<typeof button>;

@Component({
  standalone: true,
  selector: 'tealui-button',
  templateUrl: 'button.component.html',
  styleUrls: ['./button.scss'],
  imports: [CommonModule, NgIcon],
  viewProviders: [provideIcons({ ...baselineIcons, ...outlineIcons })],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TealUIButtonComponent {
  @ViewChild('ref') content: ElementRef<HTMLSpanElement>;

  /**
   * Displays the button in a ghost style with a transparent background and no border
   * @optional
   */
  @Input()
  ghost = false;

  /**
   * The name of the button.
   */
  @Input()
  name: string;

  /**
   * The tooltip of the button.
   */
  @Input()
  tooltip?: string;

  /**
   * The name of the button.
   */
  @Input()
  active?: boolean;

  /**
   * Displays the button in a round shape as a circle
   * @optional
   */
  @Input()
  round = false;

  /**
   * Color of the button
   * @required
   * @default "primary"
   */
  @Input()
  color: ButtonProps['color'] = 'primary';

  /**
   * Size of the button
   * @required
   * @default "medium"
   */
  @Input()
  size: ButtonProps['size'] = 'medium';

  /**
   * Disables the button
   * @optional
   */
  @Input()
  disabled = false;

  /**
   * Type of the button
   * @required
   * @default "button"
   */
  @Input()
  type: 'button' | 'submit' | 'reset' = 'button';

  /**
   * Button icon leading
   * Name of the icon to be displayed on the button as leading icon. if no text is provided, the icon will be centered
   * Use the icon name from the icon library (https://ng-icons.github.io/ng-icons/#/browse-icons)
   * @optional
   */
  @Input()
  icon?: string;

  /**
   * Button icon trailing
   * Name of the icon to be displayed on the button as trailing icon
   * Use the icon name from the icon library (https://ng-icons.github.io/ng-icons/#/browse-icons)
   * @optional
   */
  @Input()
  trailingIcon?: string;

  /**
   * Additional classes to apply to the button.
   * @optional
   */
  @Input()
  class?: string;

  /**
   * Emits when the button is clicked.
   */
  @Output()
  onClick = new EventEmitter<Event>();

  get iconOnly(): boolean {
    return (
      (this.content?.nativeElement?.innerText ?? '').trim() === '' &&
      this.content?.nativeElement?.childElementCount === 0
    );
  }

  @HostBinding('class')
  get hostClasses(): string {
    // if the content is empty, the button is icon only and should have a different style
    if (this.iconOnly) {
      return 'icon-only';
    }

    return '';
  }

  /**
   * Gets the classes for the button.
   */
  get classes(): string[] {
    return [
      this.class ?? '',
      button({
        color: this.color,
        ghost: this.ghost,
        round: this.round,
        size: this.size,
        disabled: this.disabled,
        active: this.active,
      }),
    ];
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
