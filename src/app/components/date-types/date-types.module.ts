import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {DateTypesComponent} from './date-types.component';
import {ReactiveFormsModule} from '@angular/forms';
import {MatChipsModule, MatDatepickerModule, MatInputModule, MatNativeDateModule, MatSelectModule} from '@angular/material';
import {DirectivesModule} from '@app/core/directives/directives.module';

@NgModule({
  declarations: [
    DateTypesComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatChipsModule,
    DirectivesModule,
  ],
  exports: [
    DateTypesComponent
  ]
})
export class DateTypesModule {
}
