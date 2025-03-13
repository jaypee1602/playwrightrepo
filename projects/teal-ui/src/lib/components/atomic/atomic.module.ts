import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { TealUIButtonComponent } from './button/button.component';

const components = [
    TealUIButtonComponent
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
export class TealUIAtomicComponentsModule { }
