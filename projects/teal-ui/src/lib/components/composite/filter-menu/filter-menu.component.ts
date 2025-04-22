import { CommonModule } from '@angular/common';
import { Component, ComponentRef, EventEmitter, Injector, Input, Output, TemplateRef, Type, ViewChild, ViewContainerRef } from '@angular/core';
import { PopoverPanelProps, TealUIPopoverComponent } from '../../atomic/popover/popover.component';
import { FilterMenuConfig } from './filter-menu.interface';
import { TealUIDateFilterComponent } from './filters/date-filter.component';
import { TealUIFilterComponent } from './filters/filter.component';
import { TealUIMultiFilterComponent } from './filters/multi-filter.component';
import { TealUINumberFilterComponent } from './filters/number-filter.component';
import { TealUISelectFilterComponent } from './filters/select-filter.component';
import { TealUIStringFilterComponent } from './filters/string-filter.component';
import { TealUIButtonComponent } from '../../atomic/button/button.component';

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
        <tealui-popover [trigger]="triggerTemplate" [width]="popoverWidth" (onClose)="onClose()">
            <ng-template #triggerTemplate>
                <tealui-button size="small" [color]="color" ghost="true" icon="monoFilterAlt" />
            </ng-template>
            <ng-template #content></ng-template>
        </tealui-popover>
    `,
})
export class TealUIFilterMenuComponent<C extends FilterMenuConfig, T = string | number[] | boolean[] | Date[] | string[]> {

    @ViewChild('content', { read: ViewContainerRef }) contentRef!: ViewContainerRef;

    private componentInstance?: TealUIFilterComponent<T, C>;

    popoverWidth: PopoverPanelProps['width'];

    @Input()
    filter: FilterMenuConfig;

    @Input()
    value: T | undefined;

    /**
     * 
     */
    @Output() onChange = new EventEmitter<T>();

    /**
     * The trigger element that will open the popover when clicked.
     */
    @Input() trigger: TemplateRef<any>;

    get color() {
        return this.active ? "secondary" : "grey";
    }

    get active() {
        debugger;
        return this.value !== undefined && this.value !== null;
    }

    ngAfterViewInit() {
        this.popoverWidth = this.filter.width;

        const injector = Injector.create({
            providers: [
                { provide: 'filter', useValue: this.filter },
                { provide: 'value', useValue: this.value }
            ]
        });

        const component: Type<TealUIFilterComponent<T, C>> = ComponentMap[this.filter.type];
        const componentRef: ComponentRef<TealUIFilterComponent<T, C>> =
            this.contentRef.createComponent(component, { injector });

        this.componentInstance = componentRef.instance;
    }

    onClose() {
        const value = this.componentInstance.value;

        if (JSON.stringify(value) !== JSON.stringify(this.value)) {
            this.onChange.emit(value);
        }

    }

    ngOnDestroy() {
        if (this.componentInstance) {
            this.contentRef.clear();
            this.componentInstance = undefined;
        }
    }

}