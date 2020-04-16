import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ReactiveFormsModule} from '@angular/forms';
import {PartnerFieldsContainer} from '@app/components/forms/partner-fields/partner-fields.container';
import {PartnerFieldsComponent} from '@app/components/forms/partner-fields/partner-fields.component';
import {MatIconModule, MatInputModule, MatSelectModule, MatTooltipModule} from '@angular/material';

@NgModule({
  declarations: [
    PartnerFieldsContainer,
    PartnerFieldsComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatSelectModule,
    MatTooltipModule,
    MatIconModule
  ],
  exports: [
    PartnerFieldsContainer,
    PartnerFieldsComponent
  ]
})
export class PartnerFieldsModule {
}
