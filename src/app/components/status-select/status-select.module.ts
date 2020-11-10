import {NgModule} from '@angular/core';
import {StatusSelectComponent} from './status-select.component';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [StatusSelectComponent],
  imports: [
    SharedModule
  ],
  exports: [
    StatusSelectComponent
  ]
})
export class StatusSelectModule {
}
