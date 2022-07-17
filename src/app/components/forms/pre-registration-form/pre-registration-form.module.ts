import { NgModule } from '@angular/core';
import { CostCentersSelectModule } from '@app/components/cost-center-select/cost-centers-select.module';
import { CategoriesSelectModule } from '@app/components/categories-select/categories-select.module';
import { PaymentMethodSelectModule } from '@app/components/payment-method-select/payment-method-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { PreRegistrationFormComponent } from './pre-registration-form.component';

@NgModule({
  declarations: [PreRegistrationFormComponent],
  imports: [
    SharedModule,
    RefObjectSelectModule,
    CostCentersSelectModule,
    CategoriesSelectModule,
    PaymentMethodSelectModule,
  ],
  exports: [PreRegistrationFormComponent],
})
export class PreRegistrationFormModule {}
