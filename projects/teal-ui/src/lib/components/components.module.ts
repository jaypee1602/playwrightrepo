import { NgModule } from '@angular/core';

import { TealUIAtomicComponentsModule } from './atomic/atomic.module';
import { TealUICompositeComponentsModule } from './composite/composite.module';

@NgModule({
    imports: [
        TealUIAtomicComponentsModule,
        TealUICompositeComponentsModule,
    ],
    exports: [
        TealUIAtomicComponentsModule,
        TealUICompositeComponentsModule,
    ],
})
export class TealUIComponentsModule { }
