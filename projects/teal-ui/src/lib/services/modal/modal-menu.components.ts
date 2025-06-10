import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { POPOVER_DATA, PopoverData, TealUIButtonComponent, TealUIModalMenu, TealUIModalMenuCallback, TealUIModalMenuItem } from '@teal-ui';

@Component({
    selector: 'do-modal-menu-popover',
    standalone: true,
    imports: [
        CommonModule,
        TealUIButtonComponent,
    ],
    template: `
        <div class="tw-flex tw-flex-col tw-gap-2">
            @for (item of wrapper.data.items; track item.id) {
                <tealui-button
                    ghost="true"
                    [icon]="item.icon"
                    (click)="onClick(item)"
                >
                    {{ item.label }}
                </tealui-button>
            }
        </div>
    `,
})
export class TealUIMenuPopoverComponent {

    protected wrapper = inject<PopoverData<{
        items: TealUIModalMenuItem[];
        onMenuItemClick?: TealUIModalMenuCallback
    }>>(POPOVER_DATA);

    onClick(item: TealUIModalMenuItem) {
        this.wrapper.data.onMenuItemClick?.(item);
    }

}