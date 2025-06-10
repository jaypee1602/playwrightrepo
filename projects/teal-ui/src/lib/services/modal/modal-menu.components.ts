import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { TealUIButtonComponent } from '../../components/atomic/button/button.component';
import { POPOVER_DATA, PopoverData } from '../../components/atomic/popover/popover.component';
import { TealUIModalMenuCallback, TealUIModalMenuItem } from './modal.service';

@Component({
  selector: 'tealui-modal-menu-popover',
  standalone: true,
  imports: [CommonModule, TealUIButtonComponent],
  template: `
    <div class="tw-flex tw-flex-col tw-gap-2">
      @for (item of wrapper.data.items; track item.id) {
        <tealui-button ghost="true" [icon]="item.icon" (click)="onClick(item)">
          {{ item.label }}
        </tealui-button>
      }
    </div>
  `,
})
export class TealUIMenuPopoverComponent {
  protected wrapper = inject<
    PopoverData<{
      items: TealUIModalMenuItem[];
      onMenuItemClick?: TealUIModalMenuCallback;
    }>
  >(POPOVER_DATA);

  onClick(item: TealUIModalMenuItem) {
    this.wrapper.data.onMenuItemClick?.(item);
  }
}
