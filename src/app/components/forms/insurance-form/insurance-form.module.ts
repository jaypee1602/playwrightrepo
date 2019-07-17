import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InsuranceFormComponent } from './insurance-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material';

@NgModule({
  declarations: [
    InsuranceFormComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule
  ],
  exports: [
    InsuranceFormComponent
  ]
})
export class InsuranceFormModule { }
