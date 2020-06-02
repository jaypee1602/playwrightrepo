import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ReactiveFormsModule} from '@angular/forms';
import {MatCheckboxModule, MatInputModule} from '@angular/material';
import {PreRegistrationFormComponent} from './pre-registration-form.component';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {CostCentersSelectModule} from '@app/components/cost-center-select/cost-centers-select.module';
import {CategoriesSelectModule} from '@app/components/categories-select/categories-select.module';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';

@NgModule({
  declarations: [
    PreRegistrationFormComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCheckboxModule,
    MatInputModule,
    RefObjectSelectModule,
    CostCentersSelectModule,
    CategoriesSelectModule,
    PaymentMethodSelectModule
  ],
  exports: [
    PreRegistrationFormComponent
  ]
})
export class PreRegistrationFormModule {
}
