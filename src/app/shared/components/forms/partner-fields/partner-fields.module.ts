import { NgModule } from '@angular/core';
import { PartnerFieldsContainer } from '@app/shared/components/forms/partner-fields/partner-fields.container';
import { PartnerFieldsComponent } from '@app/shared/components/forms/partner-fields/partner-fields.component';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';

@NgModule({
  declarations: [PartnerFieldsContainer, PartnerFieldsComponent],
  imports: [SharedModule, TealUIModule],
  exports: [PartnerFieldsContainer, PartnerFieldsComponent],
})
export class PartnerFieldsModule {}
