import { NgModule } from '@angular/core';
import { CostCentersModule } from '@app/features/settings/cost-centers/cost-centers.module';
import { PartnersModule } from '@app/features/settings/partners/partners.module';
import { SettingsRefObjModule } from './refObjects/refObjects.module';
import { SettingsRoutingModule } from './settings-routing.module';

@NgModule({
  declarations: [],
  imports: [SettingsRoutingModule, SettingsRefObjModule, PartnersModule, CostCentersModule],
})
export class SettingsModule {}
