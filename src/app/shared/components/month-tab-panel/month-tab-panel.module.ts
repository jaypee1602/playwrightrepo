import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { MonthTabPanelComponent } from './month-tab-panel.component';

@NgModule({
  declarations: [MonthTabPanelComponent],
  imports: [SharedModule],
  exports: [MonthTabPanelComponent],
})
export class MonthTabPanelModule {}
