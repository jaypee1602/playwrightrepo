import {NgModule} from '@angular/core';
import {SettingsRoutingModule} from './settings-routing.module';
import {SettingsRefObjModule} from './refObjects/refObjects.module';
import {PartnersModule} from '@app/features/settings/partners/partners.module';

@NgModule({
  declarations: [
  ],
  imports: [
    SettingsRoutingModule,
    SettingsRefObjModule,
    PartnersModule
  ]
})
export class SettingsModule {
}
