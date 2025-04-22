import { CommonModule } from "@angular/common";
import { Component, Inject } from "@angular/core";
import { FilterMenuConfig } from "../filter-menu.interface";
import { TealUIFilterComponent } from "./filter.component";
import { TealUIInputComponent } from "../../../atomic/input/input.component";
import { PopoverPanelProps, TealUIPopoverComponent } from "../../../atomic/popover/popover.component";
import { TealUIButtonComponent } from "../../../atomic/button/button.component";

export class StringFilterMenuConfig extends FilterMenuConfig {
    type = 'string';
    width: PopoverPanelProps["width"] = "xxs";
    height: PopoverPanelProps["height"] = "xxs";

    constructor({ searchable = false, reset, onReset }: Partial<Omit<{
        [K in keyof StringFilterMenuConfig]: StringFilterMenuConfig[K];
    }, "type" | "width" | "height" | "searchable" | "reset" | "onReset"> & { reset?: string, onReset: () => void, searchable?: boolean }>) {
        super({ reset, onReset, searchable });
    }
}

@Component({
    standalone: true,
    imports: [CommonModule, TealUIPopoverComponent, TealUIButtonComponent, TealUIInputComponent],
    selector: 'tealui-filter-menu-string',
    template: `
        <div class="tw-gap-2 tw-flex tw-flex-col">
            <div class="tw-gap-1 tw-p-1 tw-flex tw-flex-col tw-max-h-52 tw-overflow-y-auto">
                <tealui-input type="text" [clearable]="false" [value]="_value" (change)="onChange($event)" />
            </div>
            <div class="tw-flex tw-justify-end tw-mt-1 tw-border-solid tw-border-teal-grey-200 tw-border-0 tw-border-t tw-pt-1">
                <tealui-button class="!tw-w-full" (click)="filter.onReset()" ghost="true" color="secondary">{{ reset }}</tealui-button>
            </div>
        </div>
    `,
})
export class TealUIStringFilterComponent extends TealUIFilterComponent<string, StringFilterMenuConfig> {

    query: string = '';

    constructor(
        @Inject("data") { filter, value }: {
            filter: StringFilterMenuConfig;
            value: string;
        }
    ) {
        super(filter, value);
    }

    onChange(e) {
        const value = e.target.value;
        this.value = value ?? "";
    }

    get _value() {
        return this.value ?? "";
    }

    get data() {
        return this.value;
    }

}