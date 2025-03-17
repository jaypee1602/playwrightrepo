import { CommonModule } from '@angular/common';
import { Component, EventEmitter, HostBinding, Input, Output } from '@angular/core';
import { cva } from "class-variance-authority";
import { TealUIButtonComponent } from '../button/button.component';
import { TealUIButtonGroupComponent } from '../button-group/button-group.component';

const hfb = cva(["tealui-horizontal-select-bar"], {
    variants: {
        disabled: {
            false: null,
            true: "disabled",
        },
        fullWidth: {
            false: "fit-content",
            true: "full-width",
        }
    },
    defaultVariants: {
        disabled: false,
        fullWidth: false,
    },
});

const hfbItem = cva(["tealui-horizontal-select-bar-item"], {
    variants: {
        selected: {
            true: "active",
            false: null,
        },
        disabled: {
            false: null,
            true: "disabled",
        },

    },
    defaultVariants: {
        selected: false,
        disabled: false,
    },
});

export type TealUIHorizontalSelectBarOption = {
    value: string;
    label: string;
    disabled?: boolean;
}

@Component({
    standalone: true,
    selector: 'tealui-horizontal-select-bar',
    templateUrl: './horizontal-select-bar.component.html',
    styleUrls: ['./horizontal-select-bar.component.scss'],
    imports: [
        CommonModule,
        TealUIButtonComponent,
        TealUIButtonGroupComponent,
    ],
})
export class TealUIHorizontalSelectBarComponent {

    /**
     * The options for the select.
     */
    @Input()
    value: TealUIHorizontalSelectBarOption["value"];

    /**
     * The options for the select.
     */
    @Input()
    options: TealUIHorizontalSelectBarOption[] = [];

    /**
     * Changes to width of the select bar to 100% of the parent container and not content-fit.
     */
    @Input() fullWidth: boolean = false;

    /**
     * Disables all options in the select bar.
     * @optional
     */
    @Input()
    disabled: boolean = false;

    /**
     * Emits when the selection changes.
     */
    @Output()
    onSelectionChanged = new EventEmitter<TealUIHorizontalSelectBarOption["value"]>();

    /**
     * Gets the classes
     * @returns {string} The classes for the component.
     */
    @HostBinding('class') protected get classes(): string {
        return hfb({
            fullWidth: this.fullWidth,
        });
    }

    /**
     * Gets the classes for each item
     * @param item {TealUIHorizontalSelectBarOption} The item to get the classes for.
     * @returns {string} The classes for the item.
     */
    protected itemClasses(item: TealUIHorizontalSelectBarOption) {
        return hfbItem({
            selected: this.active(item),
            disabled: this.disabled || item.disabled,
        });
    }

    /**
     * Checks if the item is active.
     * @param item {TealUIHorizontalSelectBarOption} The item to check.
     * @returns {boolean} `true` if the item is active; otherwise, `false`.
     */
    protected active(item: TealUIHorizontalSelectBarOption) {
        return item.value === this.value;
    }

    /**
     * Handles the click event for the item and emits the selection change.
     * @param option {TealUIHorizontalSelectBarOption} The option that was clicked.
     */
    protected selectOption(option: TealUIHorizontalSelectBarOption) {
        this.onSelectionChanged.emit(option.value);
    }
}