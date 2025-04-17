import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  Host,
  HostBinding,
  HostListener,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { cva, VariantProps } from 'class-variance-authority';

import * as baselineIcons from '@ng-icons/material-icons/baseline';
import * as outlineIcons from '@ng-icons/material-icons/outline';
import * as heroOutlineIcons from '@ng-icons/heroicons/outline';
import * as heroSolidIcons from '@ng-icons/heroicons/solid';
import * as bootstrapIcons from '@ng-icons/bootstrap-icons';

const button = cva(['tealui-button'], {
  variants: {
    active: {
      false: null,
      true: ['active'],
    },
    selected: {
      false: null,
      true: ['selected'],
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
      true: ["disabled"],
    },
    ghost: {
      false: null,
      true: ['ghost'],
    },
    round: {
      false: null,
      true: ['round'],
    },
    iconOnly: {
      true: ['icon-only'],
      false: null,
    }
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
  template: `
    <ng-icon *ngIf="!!icon" class="icon leading-icon" [name]="icon" />
    <span #ref class="content">
      <ng-content></ng-content>
    </span>
    <ng-icon *ngIf="!!trailingIcon" class="icon trailing-icon" [name]="trailingIcon" />
  `,
  styleUrls: ['./button.scss'],
  imports: [CommonModule, NgIcon],
  viewProviders: [provideIcons({ ...baselineIcons, ...outlineIcons, ...heroOutlineIcons, ...heroSolidIcons, ...bootstrapIcons })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'button',
  }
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
   * 
   */
  @Input()
  active?: boolean;

  /**
 * 
 */
  @Input()
  selected?: boolean;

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

  get iconOnly(): boolean {
    return (
      (this.content?.nativeElement?.innerText ?? '').trim() === '' &&
      this.content?.nativeElement?.childElementCount === 0
    );
  }

  /**
   * Gets the classes for the button.
   */
  @HostBinding('class')
  get classes(): string {
    return [
      this.class ?? '',
      button({
        color: this.color,
        ghost: this.ghost,
        round: this.round,
        size: this.size,
        disabled: this.disabled,
        active: this.active,
        selected: this.selected,
        iconOnly: this.iconOnly
      }),
    ].join(' ');
  }


  @HostBinding('attr.aria-label')
  get ariaLabel() {
    return this.tooltip ?? this.name;
  }

  @HostBinding('attr.name')
  get attrName() {
    return this.name;
  }

  @HostBinding('attr.active')
  get attrActive() {
    return this.active;
  }

  @HostBinding('attr.type')
  get attrType() {
    return this.type;
  }

  @HostBinding('attr.disabled')
  get attrDisabled() {
    return this.disabled ? true : null;
  }

  @HostBinding('attr.aria-disabled')
  get attrAriaDisabled() {
    return this.disabled ? true : null;
  }

  /**
   * Emits when the button is clicked.
   */
  @Output()
  click = new EventEmitter<Event>();

}
