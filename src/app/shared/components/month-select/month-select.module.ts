import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { MonthSelectComponent } from './month-select.component';

@NgModule({
  declarations: [MonthSelectComponent],
  imports: [SharedModule],
  exports: [MonthSelectComponent],
})
export class MonthSelectModule {}
