import {NgModule} from '@angular/core';
import {PartnerFieldsContainer} from '@app/components/forms/partner-fields/partner-fields.container';
import {PartnerFieldsComponent} from '@app/components/forms/partner-fields/partner-fields.component';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    PartnerFieldsContainer,
    PartnerFieldsComponent
  ],
  imports: [SharedModule],
  exports: [
    PartnerFieldsContainer,
    PartnerFieldsComponent
  ]
})
export class PartnerFieldsModule {
}
