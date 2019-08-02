import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {PartnerFormComponent} from './partner-form.component';
import {ReactiveFormsModule} from '@angular/forms';
import {
  MatAutocompleteModule, MatInputModule, MatProgressSpinnerModule, MatSelectModule, MatExpansionModule,
  MatButtonModule, MatIconModule, MatTooltipModule
} from '@angular/material';

@NgModule({
  declarations: [
    PartnerFormComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatAutocompleteModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    MatButtonModule,
    MatExpansionModule,
    MatIconModule,
    MatTooltipModule
  ],
  exports: [
    PartnerFormComponent
  ]
})
export class PartnerFormModule {
}
