import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {PreRegistrationFormComponent} from './pre-registration-form.component';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {CostCenterSelectModule} from '@app/components/cost-center-select/cost-center-select.module';
import {CategoriesSelectModule} from '@app/components/categories-select/categories-select.module';
import {MatCheckboxModule, MatInputModule} from '@angular/material';
import {ReactiveFormsModule} from '@angular/forms';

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
    CostCenterSelectModule,
    CategoriesSelectModule
  ],
  exports: [
    PreRegistrationFormComponent
  ]
})
export class PreRegistrationFormModule {
}
