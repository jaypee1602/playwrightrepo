import { NgModule } from '@angular/core';
import { CardViewModule } from '@app/components/card-view/card-view.module';
import { SharedModule } from '@app/shared/shared.module';

import { DashboardRefObjectComponent } from './dashboard-ref-object.component';
import { PartnersWidgetComponent } from './partners-widget/partners-widget.component';

@NgModule({
  declarations: [DashboardRefObjectComponent, PartnersWidgetComponent],
  exports: [DashboardRefObjectComponent, PartnersWidgetComponent],
  imports: [SharedModule, CardViewModule],
})
export class DashboardRefObjectModule {}
