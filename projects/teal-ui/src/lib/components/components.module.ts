import { NgModule } from '@angular/core';

import { TealUIAtomicComponentsModule } from './atomic/atomic.module';
import { TealUICompositeComponentsModule } from './composite/composite.module';
import { TealUIFormComponentsModule } from './form/form.module';

@NgModule({
  imports: [TealUIAtomicComponentsModule, TealUICompositeComponentsModule, TealUIFormComponentsModule],
  exports: [TealUIAtomicComponentsModule, TealUICompositeComponentsModule, TealUIFormComponentsModule],
})
export class TealUIComponentsModule {}
