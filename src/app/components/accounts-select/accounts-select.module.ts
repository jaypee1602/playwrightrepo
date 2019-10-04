import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccountsSelectComponent } from '@app/components/accounts-select/accounts-select.component';
import { MatProgressSpinnerModule, MatSelectModule, MatAutocompleteModule, MatInputModule } from '@angular/material';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AccountsSelectComponent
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
    AccountsSelectComponent
  ]
})
export class AccountsSelectModule { }
