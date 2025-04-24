import { CommonModule } from "@angular/common";
import { Component, Inject, output } from "@angular/core";
import { TealUIFilterComponent } from "./filter.component";
import { FilterMenuConfig } from "../filter-menu.interface";
import { TealUIPopoverComponent } from "../../../atomic/popover/popover.component";
import { TealUIButtonComponent } from "../../../atomic/button/button.component";

export enum DateFilterMenuLevel {
    Day = 'day',
    Week = 'week',
    Month = 'month',
    Quarter = 'quarter',
    Year = 'year',
}


export class DateFilterMenuConfig extends FilterMenuConfig {
    type = 'date';
    searchable = false;

    coarseLevel: DateFilterMenuLevel;
    fineLevel: DateFilterMenuLevel;
    range: boolean;
    minDate: Date;
    maxDate: Date;

    constructor({ coarseLevel, fineLevel, range, minDate, maxDate, submitLabel, resetLabel, onReset }: Partial<Omit<{
        [K in keyof DateFilterMenuConfig]: DateFilterMenuConfig[K];
    }, "type" | "searchable" | "submitLabel" | "resetLabel" | "reset"> & { submitLabel?: string, resetLabel?: string, onReset: () => void }>) {
        super({ submitLabel, resetLabel, onReset });
        this.coarseLevel = coarseLevel;
        this.fineLevel = fineLevel;
        this.range = range;
        this.minDate = minDate;
        this.maxDate = maxDate;
    }
}


@Component({
    standalone: true,
    imports: [CommonModule, TealUIPopoverComponent, TealUIButtonComponent],
    selector: 'tealui-filter-menu-date',
    template: ``
})
export class TealUIDateFilterComponent extends TealUIFilterComponent<Date[], DateFilterMenuConfig> {

    onClose = output();
    
    constructor(
        @Inject("data") { filter, value, submit }: {
            filter: DateFilterMenuConfig;
            value: Date[];
            submit: (value: Date[]) => void;
        }
    ) {
        super(filter, value, submit);
    }

}