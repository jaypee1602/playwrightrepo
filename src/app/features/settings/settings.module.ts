import {NgModule} from '@angular/core';
import {SettingsRoutingModule} from './settings-routing.module';
import {SettingsRefObjModule} from './refObjects/refObjects.module';
import {PartnersModule} from '@app/features/settings/partners/partners.module';
import {PaymentsModule} from '@app/features/settings/payments/payments.module';
import {UsersModule} from '@app/features/settings/users/users.module';
import {UsersRightsModule} from '@app/features/settings/users-rights/users-rights.module';

@NgModule({
  declarations: [],
  imports: [
    SettingsRoutingModule,
    SettingsRefObjModule,
    PartnersModule,
    PaymentsModule,
    UsersModule,
    UsersRightsModule
  ]
})
export class SettingsModule {
}
