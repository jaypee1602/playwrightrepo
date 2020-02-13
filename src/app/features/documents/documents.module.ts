import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {DocumentsComponent} from './documents.component';
import {
  MatButtonModule, MatDatepickerModule,
  MatIconModule,
  MatInputModule,
  MatProgressSpinnerModule,
  MatRippleModule,
  MatSortModule,
  MatTableModule
} from '@angular/material';
import {DocumentsGridComponent} from './documents-grid/documents-grid.component';
import {CategoriesSelectModule} from '@app/components/categories-select/categories-select.module';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {PartnersSelectModule} from '@app/components/partners-select/partners-select.module';
import {ButtonModule} from '@app/components/button/button.module';
import {ReactiveFormsModule} from '@angular/forms';
import {DirectivesModule} from '@app/core/directives/directives.module';

@NgModule({
  declarations: [DocumentsComponent, DocumentsGridComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatRippleModule,
    MatIconModule,
    MatTableModule,
    MatInputModule,
    MatButtonModule,
    MatSortModule,
    MatProgressSpinnerModule,
    MatDatepickerModule,
    DirectivesModule,
    CategoriesSelectModule,
    RefObjectSelectModule,
    PartnersSelectModule,
    ButtonModule
  ]
})
export class DocumentsModule {
}
