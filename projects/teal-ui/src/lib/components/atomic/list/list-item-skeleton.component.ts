import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, HostBinding, input } from '@angular/core';
import { ListItemProps, ListItemSkeletonVariance } from './list.variance';
import { TealUIButtonComponent } from '../button/button.component';
import { TealUIIconComponent } from '../icon/icon.component';
import { TealUISkeletonComponent } from '../skeleton/skeleton.component';

@Component({
  selector: 'tealui-list-item-skeleton',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TealUIButtonComponent, TealUIIconComponent, TealUISkeletonComponent],
  host: {
    class: 'tw-relative',
  },
  template: ` <tealui-skeleton width="full" height="full" /> `,
})
export class TealUIListItemSkeletonComponent {
  /**
   * The size of the list items.
   */
  size = input<ListItemProps['size']>('medium');

  /**
   * Gets the classes for the item.
   */
  @HostBinding('class') get classes(): string {
    return ListItemSkeletonVariance({
      size: this.size(),
    });
  }
}
