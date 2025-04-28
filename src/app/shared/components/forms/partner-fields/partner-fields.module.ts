import { NgModule } from '@angular/core';
import { PartnerFieldsContainerComponent } from '@app/shared/components/forms/partner-fields/partner-fields.container';
import { PartnerFieldsComponent } from '@app/shared/components/forms/partner-fields/partner-fields.component';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';

@NgModule({
  declarations: [PartnerFieldsContainerComponent, PartnerFieldsComponent],
  imports: [SharedModule, TealUIModule],
  exports: [PartnerFieldsContainerComponent, PartnerFieldsComponent],
})
export class PartnerFieldsModule {}
