import { CommonModule } from "@angular/common";
import { Component, Inject } from "@angular/core";
import { PopoverPanelProps, TealUIButtonComponent, TealUIPopoverComponent } from "@teal-ui";
import { TealUIFilterComponent } from "./filter.component";
import { FilterMenuConfig } from "../filter-menu.interface";
import { TealUIInputComponent } from "../../../atomic/input/input.component";

export class NumberFilterMenuConfig extends FilterMenuConfig {
    type = 'number';
    width: PopoverPanelProps["width"] = "xxs";
    height: PopoverPanelProps["height"] = "xxs";

    min?: number;
    max?: number;
    unit?: string;

    minPlaceholder?: string;
    maxPlaceholder?: string;
    placeholder?: string;

    constructor({ min, max, unit, placeholder, minPlaceholder, maxPlaceholder, reset, onReset }: Partial<Omit<{
        [K in keyof NumberFilterMenuConfig]: NumberFilterMenuConfig[K];
    }, "type" | "width" | "height" | "reset" | "onReset"> & { reset?: string, onReset: () => void }>) {
        super({ reset, onReset, searchable: false });
        this.min = min;
        this.max = max;
        this.unit = unit;
        this.minPlaceholder = minPlaceholder;
        this.maxPlaceholder = maxPlaceholder;
        this.placeholder = placeholder;
    }
}

@Component({
    standalone: true,
    imports: [CommonModule, TealUIPopoverComponent, TealUIButtonComponent],
    selector: 'tealui-filter-menu-number',
    template: `
        <div class="tw-gap-2 tw-flex tw-flex-col">
            <div class="tw-gap-1 tw-flex tw-flex-col">
                <div class="tw-flex tw-flex-1 tw-flex-row tw-gap-1 tw-justify-stretch">    
                    <input type="number" [min]="filter.min" [max]="filter.max" class="tw-flex-1" [placeholder]="placeholder" [value]="single" (change)="onChangeAll($event)" />
                    <span>{{filter.unit}}</span>
                </div>
                <div class="tw-flex tw-flex-1 tw-flex-col tw-gap-1 tw-justify-between tw-border-solid tw-border-0 tw-border-t tw-border-teal-grey-200 tw-pt-1">
                    <div class="tw-flex tw-flex-1 tw-flex-row tw-gap-1 tw-justify-stretch">    
                        <input type="number" [min]="filter.min" [max]="filter.max" class="tw-flex-1" [placeholder]="minPlaceholder" [value]="min" (change)="onChangeMin($event)" />
                        <span>{{filter.unit}}</span>
                    </div>
                    <div class="tw-flex tw-flex-1 tw-flex-row tw-gap-1 tw-justify-stretch">    
                        <input type="number" [min]="filter.min" [max]="filter.max" class="tw-flex-1" [placeholder]="maxPlaceholder" [value]="max" (change)="onChangeMax($event)" />
                        <span>{{filter.unit}}</span>
                    </div>
                </div>
            </div>
            <div class="tw-flex tw-justify-end tw-mt-2 tw-border-solid tw-border-teal-grey-200 tw-border-0 tw-border-t tw-pt-1">
                <tealui-button class="!tw-w-full" (click)="filter.onReset()" ghost="true" color="secondary">{{ reset }}</tealui-button>
            </div>
        </div>
    `,
})
export class TealUINumberFilterComponent extends TealUIFilterComponent<string[], NumberFilterMenuConfig> {

    constructor(
        @Inject("data") { filter, value }: {
            filter: NumberFilterMenuConfig;
            value: string[];
        }
    ) {
        super(filter, value);
    }

    onChangeAll(e) {
        const value = e.target.value;
        this.value = [value, value];
    }

    onChangeMin(e) {
        const value = e.target.value;
        const max = this.value && this.value.length > 1 ? this.value[1] : undefined;
        this.value = [value, max];
    }

    onChangeMax(e) {
        const value = e.target.value;
        const min = this.value && this.value.length > 0 ? this.value[0] : undefined;
        this.value = [min, value];
    }

    get single() {
        if (this.min === this.max) {
            return this.min;
        }
        return "";
    }

    get min() {
        return this.value && this.value.length > 0 ? this.value[0] ?? "" : "";
    }

    get max() {
        return this.value && this.value.length > 1 ? this.value[1] ?? "" : "";
    }

    get placeholder() {
        return this.filter.placeholder ?? "";
    }

    get minPlaceholder() {
        return this.filter.minPlaceholder ?? "";
    }

    get maxPlaceholder() {
        return this.filter.maxPlaceholder ?? "";
    }

    get data() {
        return this.value;
    }

}