import {NgModule} from '@angular/core';
import {PartnersComponent} from './partners.component';
import {PartnersGridComponent} from './partners-grid/partners-grid.component';
import {UpsertPartnerComponent} from './upsert-partner/upsert-partner.component';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {PartnerFieldsModule} from '@app/components/forms/partner-fields/partner-fields.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    PartnersComponent,
    PartnersGridComponent,
    UpsertPartnerComponent
  ],
  imports: [
    SharedModule,
    CardViewModule,
    PartnerFieldsModule,
  ],
  exports: [
    PartnersComponent
  ]
})
export class PartnersModule {
}
