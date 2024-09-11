import { NgModule } from '@angular/core';
// import { NgxGraphModule } from '@swimlane/ngx-graph';
import { CardViewModule } from '@app/shared/components/card-view/card-view.module';
import { DashboardGeneralModule } from '@app/features/dashboard/dashboard-general/dashboard-general.module';
import { SharedModule } from '@app/shared/shared.module';
import { UnitQuotasModule } from '@app/shared/components/unit-quotas/unit-quotas.module';
import { TealUIModule } from '@teal-ui';
import { RefObjectDistributionComponents } from './refObject-distribution/refObject-distribution.components';
import { RefObjectsComponent } from './refObjects.components';

@NgModule({
  declarations: [RefObjectsComponent],
  imports: [
    SharedModule,
    /* NgxGraphModule, */ DashboardGeneralModule,
    CardViewModule,
    UnitQuotasModule,
    TealUIModule,
    RefObjectDistributionComponents,
  ],
  exports: [RefObjectsComponent],
})
export class SettingsRefObjModule {}
