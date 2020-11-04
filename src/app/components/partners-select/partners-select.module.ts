import {NgModule} from '@angular/core';
import {PartnersSelectComponent} from './partners-select.component';
import {PartnersSelectContainer} from '@app/components/partners-select/partners-select.container';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    PartnersSelectComponent,
    PartnersSelectContainer
  ],
  imports: [
    SharedModule
  ],
  exports: [
    PartnersSelectContainer
  ]
})
export class PartnersSelectModule {
}
