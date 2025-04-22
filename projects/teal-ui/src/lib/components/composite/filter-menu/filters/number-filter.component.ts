import { CommonModule } from "@angular/common";
import { Component, Inject } from "@angular/core";
import { TealUIButtonComponent, TealUIPopoverComponent } from "@teal-ui";
import { TealUIFilterComponent } from "./filter.component";
import { FilterMenuConfig } from "../filter-menu.interface";

export class NumberFilterMenuConfig extends FilterMenuConfig {
    type = 'number';
    searchable = false;

    min?: number;
    max?: number;

    constructor({ min, max, reset, onReset }: Partial<Omit<{
        [K in keyof NumberFilterMenuConfig]: NumberFilterMenuConfig[K];
    }, "type" | "searchable" | "reset" | "onReset"> & { reset?: string, onReset?: () => void }>) {
        super({ reset, onReset });
        this.min = min;
        this.max = max;
    }
}

@Component({
    standalone: true,
    imports: [CommonModule, TealUIPopoverComponent, TealUIButtonComponent],
    selector: 'tealui-filter-menu-number',
    template: ``
})
export class TealUINumberFilterComponent extends TealUIFilterComponent<number[], NumberFilterMenuConfig> {

    constructor(
        @Inject("filter") filter: NumberFilterMenuConfig,
        @Inject("value") value: number[]
    ) {
        super(filter, value);
    }

}