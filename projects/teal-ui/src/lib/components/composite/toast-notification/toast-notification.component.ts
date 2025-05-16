import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, HostBinding, Input, Output } from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { cva, VariantProps } from 'class-variance-authority';

import { animate, style, transition, trigger } from '@angular/animations';
import { provideIcons } from '../../../common/provide-icons';
import { TealUIButtonComponent } from '../../atomic/button/button.component';

const toast = cva('toast', {
  variants: {
    type: {
      success: 'toast-success',
      error: 'toast-error',
      info: 'toast-info',
      warning: 'toast-warning',
    },
  },
  defaultVariants: {
    type: 'success',
  },
});

export type ToastProps = VariantProps<typeof toast>;

const iconMap: Record<ToastProps['type'], string> = {
  success: 'matCheckCircleOutline',
  error: 'matErrorOutlineOutline',
  info: 'matInfoOutline',
  warning: 'matWarningAmberOutline',
};

@Component({
  standalone: true,
  selector: 'tealui-toast',
  templateUrl: './toast-notification.component.html',
  styleUrls: ['./toast-notification.component.scss'],
  imports: [CommonModule, NgIcon, TealUIButtonComponent],
  viewProviders: [provideIcons()],
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [
    trigger('enterLeaveAnimation', [
      transition('void => *', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('0.5s ease-out'),
      ]),
      transition('* => void', [
        animate('0.5s ease-in', style({ opacity: 0, transform: 'translateY(20px)' })),
      ]),
    ]),
  ],
})
export class TealUIToastComponent {
  @HostBinding('@enterLeaveAnimation') animate = true;

  @Input() message? = '';

  @Input() title = '';

  @Input() action = '';

  @Input() type: ToastProps['type'] = 'success';

  /**
   * Name of the icon to be displayed on the toast.
   * Use the icon name from the icon library (https://ng-icons.github.io/ng-icons/#/browse-icons)
   * These icon libraries are supported:
   * - Bootstrap
   * - Heroicons (baseline, solid)
   * - Material (baseline, outline)
   * - Mono
   * @optional
   */
  @Input() icon?: string;

  @Output() actionPressed = new EventEmitter<void>();

  @Output() closed = new EventEmitter<void>();

  @HostBinding('class') protected get classes() {
    return toast({ type: this.type });
  }

  /**
   * Gets the icon for the toast. If an icon is provided, it will override the default icon.
   */
  protected get _icon() {
    return this.icon ?? iconMap[this.type];
  }

  /**
   * Triggers the action event, when the action button is clicked.
   */
  protected handleAction() {
    this.actionPressed.emit();
  }

  /**
   * Triggers the close event, when the close button is clicked.
   */
  protected handleClose() {
    this.closed.emit();
  }
}
