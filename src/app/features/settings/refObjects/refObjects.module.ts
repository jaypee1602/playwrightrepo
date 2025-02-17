import { NgModule } from '@angular/core';
// import { NgxGraphModule } from '@swimlane/ngx-graph';
import { DatePipe } from '@angular/common';
import { DashboardGeneralModule } from '@app/features/dashboard/dashboard-general/dashboard-general.module';
import { CardViewModule } from '@app/shared/components/card-view/card-view.module';
import { UnitQuotasModule } from '@app/shared/components/unit-quotas/unit-quotas.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { RefObjectDistributionComponent } from './refObject-distribution/ref-object-distribution.component';
import { RefObjectsComponent } from './refObjects.components';

@NgModule({
  declarations: [RefObjectsComponent],
  imports: [
    SharedModule,
    /* NgxGraphModule, */ DashboardGeneralModule,
    CardViewModule,
    UnitQuotasModule,
    TealUIModule,
    RefObjectDistributionComponent,
  ],
  providers: [DatePipe],
  exports: [RefObjectsComponent],
})
export class SettingsRefObjModule {}
