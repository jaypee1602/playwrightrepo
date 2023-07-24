import { CdkStepperModule } from '@angular/cdk/stepper';
import { NgModule } from '@angular/core';
import { BankAccessComponent } from '@app/shared/components/form-wizard/bank-access/bank-access.component';
import { PaymentMethodSelectModule } from '@app/shared/components/payment-method-select/payment-method-select.module';
import { ProgressbarModule } from '@app/shared/components/progressbar/progressbar.module';
import { UsersSelectModule } from '@app/shared/components/users-select/users-select.module';
import { DirectivesModule } from '@app/shared/directives/directives.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { MonthSelectModule } from '../month-select/month-select.module';
import { NumberInputModule } from '../number-input/number-input.module';
import { TaxAccountsSelectModule } from '../tax-accounts-select/tax-accounts-select.module';
import { BankAssignComponent } from './bank-assign/bank-assign.component';
import { BankImportComponent } from './bank-import/bank-import.component';
import { CompleteStepComponent } from './complete-step/complete-step.component';
import { CreateRefObjectComponent } from './create-ref-object/create-ref-object.component';
import { CreateUserComponent } from './create-user/create-user.component';
import { FormWizardComponent } from './form-wizard.component';
import { InitialStepComponent } from './initial-step/initial-step.component';

const COMPONENTS = [
  FormWizardComponent,
  InitialStepComponent,
  CreateRefObjectComponent,
  BankImportComponent,
  CreateUserComponent,
  BankAssignComponent,
  BankAccessComponent,
  CompleteStepComponent,
];

@NgModule({
  declarations: [...COMPONENTS],
  imports: [
    SharedModule,
    NumberInputModule,
    MonthSelectModule,
    TaxAccountsSelectModule,
    TealUIModule,
    ProgressbarModule,
    CdkStepperModule,
    UsersSelectModule,
    PaymentMethodSelectModule,
    DirectivesModule,
  ],
  exports: [...COMPONENTS],
})
export class FormWizardModule {}
