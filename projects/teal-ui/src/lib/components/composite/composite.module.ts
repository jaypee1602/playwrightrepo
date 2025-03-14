import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { TealUIHorizontalFilterBarComponent } from './horizontal-filter-bar/horizontal-filter-bar.component';
import { TealUICursorPaginatorComponent } from './cursor-paginator/cursor-paginator.component';
import { TealUILimitSelectComponent } from './limit-select/limit-select.component';
import { TealUIOrderSelectComponent } from './order-select/order-select.component';

const components = [
    TealUIHorizontalFilterBarComponent,
    TealUICursorPaginatorComponent,
    TealUILimitSelectComponent,
    TealUIOrderSelectComponent,
];

@NgModule({
    imports: [
        CommonModule,
        ...components
    ],
    exports: [
        ...components
    ],
})
export class TealUICompositeComponentsModule { }
