import { CommonModule } from "@angular/common";
import { Component, Inject, inject } from "@angular/core";
import { TealUIFilterComponent } from "./filter.component";
import { FilterMenuConfig } from "../filter-menu.interface";
import { TealUIPopoverComponent } from "../../../atomic/popover/popover.component";
import { TealUIButtonComponent } from "../../../atomic/button/button.component";
import { TealUIInputComponent } from "../../../atomic/input/input.component";

export class StringFilterMenuConfig extends FilterMenuConfig {
    type = 'string';
    searchable = false;

    constructor({ reset, onReset }: Partial<Omit<{
        [K in keyof StringFilterMenuConfig]: StringFilterMenuConfig[K];
    }, "type" | "searchable" | "reset" | "onReset"> & { reset?: string, onReset: () => void }>) {
        super({ reset, onReset });
    }
}

@Component({
    standalone: true,
    imports: [CommonModule, TealUIPopoverComponent, TealUIButtonComponent, TealUIInputComponent],
    selector: 'tealui-filter-menu-string',
    template: `
        <div class="tw-gap-2 tw-flex tw-flex-col">
            <tealui-input value="" change="" />
        </div>
    `,
})
export class TealUIStringFilterComponent extends TealUIFilterComponent<string, StringFilterMenuConfig> {

    constructor(
        @Inject("filter") filter: StringFilterMenuConfig,
        @Inject("value") value: string
    ) {
        super(filter, value);
    }

}