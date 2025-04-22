import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, Type } from '@angular/core';
import { TealUIButtonComponent } from '../../atomic/button/button.component';
import { TealUIPopoverComponent } from '../../atomic/popover/popover.component';
import { FilterMenuConfig } from './filter-menu.interface';
import { TealUIDateFilterComponent } from './filters/date-filter.component';
import { TealUIFilterComponent } from './filters/filter.component';
import { TealUIMultiFilterComponent } from './filters/multi-filter.component';
import { TealUINumberFilterComponent } from './filters/number-filter.component';
import { TealUISelectFilterComponent } from './filters/select-filter.component';
import { TealUIStringFilterComponent } from './filters/string-filter.component';

const ComponentMap = {
    'date': TealUIDateFilterComponent,
    'multi': TealUIMultiFilterComponent,
    'number': TealUINumberFilterComponent,
    'select': TealUISelectFilterComponent,
    'string': TealUIStringFilterComponent,
}

@Component({
    standalone: true,
    imports: [CommonModule, TealUIPopoverComponent, TealUIButtonComponent],
    selector: 'tealui-filter-menu',
    template: `
        <tealui-popover 
            [contentClass]="content" 
            [contentData]="data"
            (close)="handlePopoverClose($event)"
        >
            <tealui-button size="small" [color]="color" ghost="true" icon="monoFilterAlt" />
        </tealui-popover>
    `
})
export class TealUIFilterMenuComponent<C extends FilterMenuConfig, T = string | number[] | boolean[] | Date[] | string[]> {

    content!: Type<TealUIFilterComponent<T, C>>;

    @Input()
    filter: FilterMenuConfig;

    @Input()
    value: T | undefined;

    /**
     * 
     */
    @Output() change = new EventEmitter<T>();

    get color() {
        return this.active ? "secondary" : "grey";
    }

    get active() {
        return this.value !== undefined && this.value !== null;
    }

    get data() {
        return {
            filter: this.filter,
            value: this.value,
        }
    }

    ngAfterViewInit() {
        const component: Type<TealUIFilterComponent<T, C>> = ComponentMap[this.filter.type];
        this.content = component;
    }

    handlePopoverClose(value: any): void {
        if (JSON.stringify(value) !== JSON.stringify(this.value)) {
            this.change.emit(value);
        }
    }

}