import { NgModule } from '@angular/core';
import { CostCentersSelectModule } from '@app/shared/components/cost-center-select/cost-centers-select.module';
import { CategoriesSelectModule } from '@app/shared/components/categories-select/categories-select.module';
import { PaymentMethodSelectModule } from '@app/shared/components/payment-method-select/payment-method-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { PreRegistrationFormComponent } from '@app/shared/components/forms';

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
