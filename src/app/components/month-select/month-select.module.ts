import {NgModule} from '@angular/core';
import {MonthSelectComponent} from './month-select.component';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [MonthSelectComponent],
  imports: [
    SharedModule
  ],
  exports: [
    MonthSelectComponent
  ]
})
export class MonthSelectModule {
}
