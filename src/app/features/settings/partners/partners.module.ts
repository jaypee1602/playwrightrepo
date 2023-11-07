import { NgModule } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CardViewModule } from '@app/shared/components/card-view/card-view.module';
import { PartnerFieldsModule } from '@app/shared/components/forms/partner-fields/partner-fields.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { PartnersComponent } from './partners.component';
import { PartnersGridComponent } from './partners-grid/partners-grid.component';
import { UpsertPartnerComponent } from './upsert-partner/upsert-partner.component';

@NgModule({
  declarations: [PartnersComponent, PartnersGridComponent, UpsertPartnerComponent],
  imports: [SharedModule, CardViewModule, PartnerFieldsModule, TealUIModule, TranslateModule],
  exports: [PartnersComponent],
})
export class PartnersModule {}
