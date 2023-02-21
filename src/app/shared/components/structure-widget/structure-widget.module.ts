import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { StructureWidgetComponent } from './structure-widget.component';

@NgModule({
  declarations: [StructureWidgetComponent],
  imports: [SharedModule],
  exports: [StructureWidgetComponent],
})
export class StructureWidgetModule {}
