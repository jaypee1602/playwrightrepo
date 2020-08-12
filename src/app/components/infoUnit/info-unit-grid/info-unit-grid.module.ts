import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {InfoUnitGridComponent} from './info-unit-grid.component';
import {MatButtonModule, MatCheckboxModule, MatIconModule, MatInputModule, MatSortModule, MatTableModule} from '@angular/material';
import {CategoriesSelectModule} from '@app/components/categories-select/categories-select.module';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {PartnersSelectModule} from '@app/components/partners-select/partners-select.module';
import {ButtonModule} from '@app/components/button/button.module';
import {ReactiveFormsModule} from '@angular/forms';

@NgModule({
  declarations: [
    InfoUnitGridComponent
  ],
  imports: [
    ReactiveFormsModule,
    CommonModule,
    MatTableModule,
    MatInputModule,
    MatCheckboxModule,
    MatButtonModule,
    MatIconModule,
    MatSortModule,
    CategoriesSelectModule,
    RefObjectSelectModule,
    PartnersSelectModule,
    ButtonModule
  ],
  exports: [
    InfoUnitGridComponent
  ]
})
export class InfoUnitGridModule {
}
