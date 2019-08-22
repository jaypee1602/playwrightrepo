import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MatSelectModule} from '@angular/material';
import {ReactiveFormsModule} from '@angular/forms';
import {CategoriesSelectComponent} from './categories-select.component';
import {CategoriesSelectContainer} from './categories-select.container';


@NgModule({
  declarations: [
    CategoriesSelectComponent,
    CategoriesSelectContainer
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatSelectModule
  ],
  exports: [
    CategoriesSelectComponent,
    CategoriesSelectContainer
  ]
})
export class CategoriesSelectModule {
}
