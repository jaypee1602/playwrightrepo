import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { StatusSelectComponent } from './status-select.component';

@NgModule({
  declarations: [StatusSelectComponent],
  imports: [SharedModule],
  exports: [StatusSelectComponent],
})
export class StatusSelectModule {}
