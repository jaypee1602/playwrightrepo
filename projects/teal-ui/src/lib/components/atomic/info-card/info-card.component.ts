import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, HostBinding, Input } from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { cva, VariantProps } from 'class-variance-authority';
import { provideIcons } from '../../../common/provide-icons';

const infoCard = cva(['tealui-info-card'], {
  variants: {
    color: {
      primary: ['primary'],
      danger: ['danger'],
      warning: ['warning'],
      blueberry: ['blueberry'],
    },
    size: {
      small: ['small'],
      medium: ['medium'],
      large: ['large'],
    },
    loading: {
      true: ['loading'],
      false: [],
    },
  },
  defaultVariants: {
    color: 'primary',
    size: 'medium',
    loading: false,
  },
});

export type InfoCardProps = VariantProps<typeof infoCard>;

@Component({
  selector: 'tealui-info-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: 'info-card.component.html',
  styleUrls: ['./info-card.scss'],
  imports: [CommonModule, NgIcon],
  viewProviders: [provideIcons()],
})
export class TealUIInfoCardComponent {
  @Input()
  loading: InfoCardProps['loading'] = false;

  /**
   * Defines the color of the info card.
   * @required
   * @default "primary"
   */
  @Input()
  color: InfoCardProps['color'] = 'primary';

  /**
   * Size of the info card.
   * @required
   * @default "medium"
   */
  @Input()
  size: InfoCardProps['size'] = 'medium';

  /**
   * Label in front of the text
   * @optional
   */
  @Input()
  label?: string;

  /**
   * Adds an icon to the card
   * @optional
   */
  @Input()
  icon?: string;

  /**
   * adds an icon to the end of the card
   * @optional
   */
  @Input()
  trailingIcon?: string;

  /**
   * Gets the classes for the component.
   */
  @HostBinding('class') get classes(): string {
    return infoCard({
      color: this.color,
      size: this.size,
      loading: this.loading,
    });
  }

  /**
   * Determines if the button has text.
   */
  protected get hasLabel() {
    return (this.label ?? '').length > 0;
  }
}
