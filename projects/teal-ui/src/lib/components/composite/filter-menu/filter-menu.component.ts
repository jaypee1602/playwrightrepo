import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, Type } from '@angular/core';
import { TealUIButtonComponent } from '../../atomic/button/button.component';
import { TealUIPopoverComponent } from '../../atomic/popover/popover.component';
import { FilterMenuConfig } from './filter-menu.interface';
import { TealUINumberFilterComponent } from './filters/number-filter.component';
import { TealUISelectFilterComponent } from './filters/select-filter.component';
import { TealUIStringFilterComponent } from './filters/string-filter.component';
import { TealUIFilterComponent } from './filters/filter.component';

const ComponentMap = {
    'number': TealUINumberFilterComponent,
    'select': TealUISelectFilterComponent,
    'string': TealUIStringFilterComponent,
}

@Component({
    standalone: true,
    imports: [CommonModule, TealUIPopoverComponent, TealUIButtonComponent],
    selector: 'tealui-filter-menu',
    template: `
        <tealui-popover [contentClass]="content" [contentData]="data">
            <tealui-button class="tw-ml-1" size="small" [active]="active" [color]="color" ghost="true" icon="monoFilterAlt" />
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
        let _value = Array.isArray(this.value) ? this.value : [this.value];
        _value = _value.filter((v) => v !== undefined && v !== null);
        return _value.length > 0;
    }

    get data() {
        return {
            filter: this.filter,
            value: this.value,
            submit: this.handleSubmit.bind(this)
        }
    }

    ngAfterViewInit() {
        const component: Type<TealUIFilterComponent<T, C>> = ComponentMap[this.filter.type];
        this.content = component;
    }

    handleSubmit(value: any) {
        this.change.emit(value);
    }

}