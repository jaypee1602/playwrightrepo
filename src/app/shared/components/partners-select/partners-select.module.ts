import { NgModule } from '@angular/core';
import { PartnersSelectContainer } from '@app/shared/components/partners-select/partners-select.container';
import { SharedModule } from '@app/shared/shared.module';
import { PartnersSelectComponent } from './partners-select.component';

@NgModule({
  declarations: [PartnersSelectComponent, PartnersSelectContainer],
  imports: [SharedModule],
  exports: [PartnersSelectContainer],
})
export class PartnersSelectModule {}
