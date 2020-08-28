import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ReactiveFormsModule} from '@angular/forms';
import {MatButtonModule, MatCheckboxModule, MatIconModule, MatInputModule, MatSortModule, MatTableModule} from '@angular/material';
import {InfoUnitGridComponent} from './info-unit-grid.component';
import {ButtonModule} from '@app/components/button/button.module';
import {CategoriesSelectModule} from '@app/components/categories-select/categories-select.module';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {PartnersSelectModule} from '@app/components/partners-select/partners-select.module';
import {UsersSelectModule} from '@app/components/users-select/users-select.module';
import {StatusSelectModule} from '@app/components/status-select/status-select.module';
import {RouterModule} from '@angular/router';

@NgModule({
  declarations: [
    InfoUnitGridComponent
  ],
  imports: [
    ReactiveFormsModule,
    RouterModule,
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
    UsersSelectModule,
    StatusSelectModule,
    ButtonModule
  ],
  exports: [
    InfoUnitGridComponent
  ]
})
export class InfoUnitGridModule {
}
