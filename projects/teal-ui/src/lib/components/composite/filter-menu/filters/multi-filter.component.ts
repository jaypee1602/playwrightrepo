import { CommonModule } from "@angular/common";
import { Component, Inject, output } from "@angular/core";
import { TealUIFilterComponent } from "./filter.component";
import { FilterMenuConfig } from "../filter-menu.interface";
import { TealUIPopoverComponent } from "../../../atomic/popover/popover.component";
import { TealUIButtonComponent } from "../../../atomic/button/button.component";

type MultiFilterValue = {
    [key: string]: string | number[] | boolean[] | Date[] | string[];
}

export class MultiFilterMenuConfig extends FilterMenuConfig {
    type = 'multi';
    searchable = false;

    filters: {
        title: string;
        filter: FilterMenuConfig;
    }[]

    constructor({ filters, submitLabel, resetLabel, onReset }: Partial<Omit<{
        [K in keyof MultiFilterMenuConfig]: MultiFilterMenuConfig[K];
    }, "type" | "searchable" | "submitLabel" | "resetLabel" | "reset"> & { submitLabel?: string, resetLabel?: string, onReset: () => void }>) {
        super({ submitLabel, resetLabel, onReset });
        this.filters = filters;
    }
}

@Component({
    standalone: true,
    imports: [CommonModule, TealUIPopoverComponent, TealUIButtonComponent],
    selector: 'tealui-filter-menu-multi',
    template: `{{ filters | json }}`
})
export class TealUIMultiFilterComponent extends TealUIFilterComponent<MultiFilterValue, MultiFilterMenuConfig> {

    onClose = output();
    
    filters!: MultiFilterMenuConfig['filters'];

    constructor(
        @Inject("data") { filter, value, submit }: {
            filter: MultiFilterMenuConfig;
            value: MultiFilterValue;
            submit: (value: MultiFilterValue) => void;
        }
    ) {
        super(filter, value, submit);
        this.filters = filter.filters;
    }

}