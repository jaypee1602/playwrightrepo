import { CommonModule } from "@angular/common";
import { Component, Inject } from "@angular/core";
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

    constructor({ filters, reset, onReset }: Partial<Omit<{
        [K in keyof MultiFilterMenuConfig]: MultiFilterMenuConfig[K];
    }, "type" | "searchable" | "reset"> & { reset?: string, onReset: () => void }>) {
        super({ reset, onReset });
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

    filters!: MultiFilterMenuConfig['filters'];

    constructor(
        @Inject("filter") filter: MultiFilterMenuConfig,
        @Inject("value") value: MultiFilterValue
    ) {
        super(filter, value);
        this.filters = filter.filters;
    }


}