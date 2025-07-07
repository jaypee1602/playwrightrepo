import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  HostBinding,
  input,
  OnChanges,
  output,
  signal,
  ViewChild,
} from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { cva, VariantProps } from 'class-variance-authority';
import { provideIcons } from '../../../common/provide-icons';
import { TealUISpinnerComponent } from '../spinner/spinner.component';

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
      grey: ['grey'],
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
      true: ['disabled'],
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
    },
    orientation: {
      horizontal: ['horizontal'],
      vertical: ['vertical'],
    },
  },
  defaultVariants: {
    color: 'primary',
    size: 'medium',
    disabled: false,
    orientation: 'horizontal',
  },
});

export type ButtonProps = VariantProps<typeof button>;

@Component({
  standalone: true,
  selector: 'tealui-button',
  template: `
    <tealui-spinner *ngIf="loading()" [animated]="true" size="4" class="tw-mr-1" />
    <ng-icon *ngIf="!loading() && !!icon() && icon() !== 'empty'" class="icon leading-icon" [name]="icon()" />
    <div *ngIf="icon() === 'empty'" class="icon leading-icon"></div>
    <div #ref class="content">
      <ng-content></ng-content>
    </div>
    <ng-icon *ngIf="!!trailingIcon()" class="icon trailing-icon" [name]="trailingIcon()" />
  `,
  styleUrls: ['./button.scss'],
  imports: [CommonModule, NgIcon, TealUISpinnerComponent],
  viewProviders: [provideIcons()],
})
export class TealUIButtonComponent implements AfterViewInit, OnChanges {
  @ViewChild('ref') content: ElementRef<HTMLSpanElement>;

  /**
   * Displays a loading indicator on the button
   * @optional
   */
  loading = input<boolean>(false);

  /**
   * Displays the button in a ghost style with a transparent background and no border
   * @optional
   */
  ghost = input<boolean>(false);

  /**
   * The orientation of the button.
   * @optional
   */
  orientation = input<'horizontal' | 'vertical'>('horizontal');

  /**
   * The role of the button.
   */
  name = input<string>();

  /**
   * The role of the button.
   */
  role = input<string>('button');

  /**
   * The tooltip of the button.
   */
  tooltip = input<string>();

  /**
   *
   */
  active = input<boolean>();

  /**
   *
   */
  selected = input<boolean>();

  /**
   * Displays the button in a round shape as a circle
   * @optional
   */
  round = input<boolean>(false);

  /**
   * Color of the button
   * @required
   * @default "primary"
   */
  color = input<ButtonProps['color']>('primary');

  /**
   * Size of the button
   * @required
   * @default "medium"
   */
  size = input<ButtonProps['size']>('medium');

  /**
   * Disables the button
   * @optional
   */
  disabled = input<boolean>(false);

  /**
   * Type of the button
   * @required
   * @default "button"
   */
  type = input<'button' | 'submit' | 'reset'>('button');

  /**
   * Button icon leading
   * Name of the icon to be displayed on the button as leading icon. if no text is provided, the icon will be centered
   * Use the icon name from the icon library (https://ng-icons.github.io/ng-icons/#/browse-icons)
   * These icon libraries are supported:
   * - Bootstrap
   * - Heroicons (baseline, solid)
   * - Material (baseline, outline)
   * - Mono
   * @optional
   */
  icon = input<string | 'empty'>();

  /**
   * Button icon trailing
   * Name of the icon to be displayed on the button as trailing icon
   * Use the icon name from the icon library (https://ng-icons.github.io/ng-icons/#/browse-icons)
   * @optional
   */
  trailingIcon = input<string>();

  /**
   * Additional classes to apply to the button.
   * @optional
   */
  class = input<string>();

  private iconOnly = signal<boolean>(false);

  private checkIconOnly() {
    const textEmpty = (this.content?.nativeElement?.innerText ?? '').trim() === '';
    const childrenEmpty = (this.content?.nativeElement?.childElementCount ?? 0) === 0;
    this.iconOnly.set(textEmpty && childrenEmpty);
  }

  ngAfterViewInit(): void {
    this.checkIconOnly();
  }

  ngOnChanges(): void {
    this.checkIconOnly();
  }

  /**
   * Gets the classes for the button.
   */
  @HostBinding('class')
  get classes(): string {
    return [
      this.class() ?? '',
      button({
        color: this.color(),
        ghost: this.ghost(),
        round: this.round(),
        size: this.size(),
        disabled: this.disabled() || this.loading(),
        active: this.active(),
        selected: this.selected(),
        iconOnly: this.iconOnly(),
        orientation: this.orientation(),
      }),
    ].join(' ');
  }

  @HostBinding('attr.aria-label')
  get ariaLabel() {
    return this.tooltip ?? this.name();
  }

  @HostBinding('attr.name')
  get attrName() {
    return this.name();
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
    return this.disabled || this.loading() ? true : null;
  }

  @HostBinding('attr.aria-disabled')
  get attrAriaDisabled() {
    return this.disabled || this.loading() ? true : null;
  }

  @HostBinding('attr.role')
  get hostRole() {
    return this.role();
  }

  // eslint-disable-next-line @angular-eslint/no-output-native
  click = output<MouseEvent>();
}
