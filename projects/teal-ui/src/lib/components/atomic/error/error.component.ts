import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, HostBinding, Input } from '@angular/core';
import { cva, VariantProps } from 'class-variance-authority';

const error = cva(['tealui-error'], {
  variants: {
    show: {
      true: ['show'],
      false: ['hide'],
    },
    color: {
      default: [],
      danger: ['danger'],
      warning: ['warning'],
    },
    size: {
      small: ['small'],
      medium: ['medium'],
      large: ['large'],
    },
  },
  defaultVariants: {
    show: true,
    color: 'default',
    size: 'medium',
  },
});

export type ErrorProps = VariantProps<typeof error>;

@Component({
  selector: 'tealui-error',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <img tag="Error" aria-hidden="true" *ngIf="!!image" class="image" [src]="image" />
    <p *ngIf="!!message" class="message">{{ message }}</p>
    <p *ngIf="!!description" class="description">{{ description }}</p>
  `,
  styleUrls: ['./error.scss'],
  imports: [CommonModule],
})
export class TealUIErrorComponent {
  /**
   * The message to display.
   */
  @Input() message?: string;

  /**
   * The description to display.
   */
  @Input() description?: string;

  /**
   * The image to display.
   */
  @Input() image?: string;

  /**
   *
   */
  @Input() show?: ErrorProps['show'] = true;

  /**
   * Color of the error
   * @optional
   */
  @Input()
  color: ErrorProps['color'] = 'default';

  /**
   * Gets the classes for the button.
   */
  @HostBinding('class') get classes(): string {
    return error({
      show: this.show && (!!this.message || !!this.image),
      color: this.color,
    });
  }
}
