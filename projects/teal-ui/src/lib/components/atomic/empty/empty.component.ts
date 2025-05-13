import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, HostBinding, Input } from '@angular/core';
import { cva, VariantProps } from 'class-variance-authority';

const empty = cva(['tealui-empty'], {
  variants: {
    show: {
      true: 'show',
      false: 'hide',
    },
  },
  defaultVariants: {
    show: true,
  },
});

export type EmptyProps = VariantProps<typeof empty>;

@Component({
  selector: 'tealui-empty',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <img tag="Error" aria-hidden="true" *ngIf="!!image" class="image" [src]="image" />
    <p *ngIf="!!message" class="message">{{ message }}</p>
  `,
  styleUrls: ['./empty.scss'],
  imports: [CommonModule],
})
export class TealUIEmptyComponent {
  /**
   * The message to display.
   */
  @Input() message?: string;

  /**
   * The image to display.
   */
  @Input() image?: string;

  /**
   *
   */
  @Input() show?: EmptyProps['show'] = true;

  /**
   * Gets the classes for the button.
   */
  @HostBinding('class') get classes(): string {
    return empty({
      show: this.show && (!!this.message || !!this.image),
    });
  }
}
