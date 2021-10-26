import { NgModule } from '@angular/core';
import { PartnersModule } from '@app/features/settings/partners/partners.module';
import { PaymentsModule } from '@app/features/settings/payments/payments.module';
import { UsersModule } from '@app/features/settings/users/users.module';
import { UsersRightsModule } from '@app/features/settings/users-rights/users-rights.module';
import { CostCentersModule } from '@app/features/settings/cost-centers/cost-centers.module';
import { SettingsRefObjModule } from './refObjects/refObjects.module';
import { SettingsRoutingModule } from './settings-routing.module';
import { CashBooksModule } from './cash-books/cash-books.module';

@NgModule({
  declarations: [],
  imports: [
    SettingsRoutingModule,
    SettingsRefObjModule,
    PartnersModule,
    PaymentsModule,
    UsersModule,
    UsersRightsModule,
    CostCentersModule,
    CashBooksModule,
  ],
})
export class SettingsModule {}
