import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PartnerFormComponent } from './partner-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule, MatInputModule } from '@angular/material';

@NgModule({
  declarations: [
    PartnerFormComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatAutocompleteModule,
    MatInputModule
  ],
  exports: [
    PartnerFormComponent
  ]
})
export class PartnerFormModule { }
