import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GenericTypeAheadSelectComponent } from '@app/components/type-ahead-select/type-ahead-select.component';
import { MatProgressSpinnerModule, MatSelectModule, MatAutocompleteModule, MatInputModule } from '@angular/material';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    GenericTypeAheadSelectComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatSelectModule,
    MatInputModule,
    MatAutocompleteModule,
    MatProgressSpinnerModule
  ],
  exports: [
    GenericTypeAheadSelectComponent
  ]
})
export class GenericTypeAheadSelectModule { }
