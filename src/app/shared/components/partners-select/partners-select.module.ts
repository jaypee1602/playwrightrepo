import { NgModule } from '@angular/core';
import { PartnersSelectContainerComponent } from '@app/shared/components/partners-select/partners-select.container';
import { SharedModule } from '@app/shared/shared.module';
import { PartnersSelectComponent } from './partners-select.component';

@NgModule({
  declarations: [PartnersSelectComponent, PartnersSelectContainerComponent],
  imports: [SharedModule],
  exports: [PartnersSelectContainerComponent],
})
export class PartnersSelectModule {}
