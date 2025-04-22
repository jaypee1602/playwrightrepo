import { CommonModule } from "@angular/common";
import { Component, Inject } from "@angular/core";
import { TealUIFilterComponent } from "./filter.component";
import { FilterMenuConfig } from "../filter-menu.interface";
import { PopoverPanelProps, TealUIPopoverComponent } from "../../../atomic/popover/popover.component";
import { TealUIButtonComponent } from "../../../atomic/button/button.component";

export class SelectFilterMenuConfig extends FilterMenuConfig {
    type = 'select';
    width: PopoverPanelProps["width"] = "xxs";
    height: PopoverPanelProps["height"] = "xxs";

    multiple: boolean = false;
    options: { [key: string]: string }

    constructor({ multiple, options, searchable = false, reset, onReset }: Partial<Omit<{
        [K in keyof SelectFilterMenuConfig]: SelectFilterMenuConfig[K];
    }, "type" | "width" | "height" | "searchable" | "reset" | "onReset"> & { reset?: string, onReset: () => void, searchable?: boolean }>) {
        super({ reset, onReset, searchable });
        this.multiple = multiple;
        this.options = options;
    }
}

@Component({
    standalone: true,
    imports: [CommonModule, TealUIPopoverComponent, TealUIButtonComponent],
    selector: 'tealui-filter-menu-select',
    template: `
        <div class="tw-gap-2 tw-flex tw-flex-col">
            <div class="tw-gap-1 tw-flex tw-flex-col tw-max-h-52 tw-overflow-y-auto">
                @for (option of options; track option.key) {    
                    <tealui-button class="!tw-w-full !tw-justify-start" color="primary" ghost="true" [icon]="icon(option.key)" [selected]="selected(option.key)" (click)="onChange(option.key)">{{ option.value }}</tealui-button>
                } @empty {
                    <div>There are no options.</div>
                }
            </div>
            <div class="tw-flex tw-justify-end tw-mt-2 tw-border-solid tw-border-teal-grey-200 tw-border-0 tw-border-t tw-pt-1">
                <tealui-button class="!tw-w-full" (click)="filter.onReset()" ghost="true" color="secondary">{{ reset }}</tealui-button>
            </div>
        </div>
    `,
})
export class TealUISelectFilterComponent extends TealUIFilterComponent<string[], SelectFilterMenuConfig> {

    options!: { key: string; value: string }[];

    query: string = '';

    constructor(
        @Inject("data") { filter, value }: {
            filter: SelectFilterMenuConfig;
            value: string[];
        }
    ) {
        super(filter, value);
        this.options = Object.entries(filter.options).map(([key, value]) => ({ key, value }));
    }

    get filteredOptions() {
        if (this.filter) {
            return this.options.filter((option) => {
                return option.key.toLowerCase().includes(this.query.toLowerCase()) || option.value.toLowerCase().includes(this.query.toLowerCase());
            });
        } else {
            return this.options;
        }
    }

    icon(key: string) {
        return this.selected(key) ? 'bootstrapCheckSquareFill' : 'bootstrapSquare';
    }

    selected(key: string) {
        return (this.value ?? []).includes(key);
    }

    onChange(value: string) {
        if (this.filter.multiple) {
            this.value = (this.value ?? []).includes(value) ? this.value.filter((v) => v !== value) : [...(this.value ?? []), value];
        } else {
            this.value = [value];
        }
    }

    get data() {
        return this.value;
    }

}