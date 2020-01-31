import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {CashBooksComponent} from './cash-books.component';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {
  MatButtonModule,
  MatDialogModule,
  MatIconModule,
  MatInputModule,
  MatProgressSpinnerModule,
  MatSelectModule,
  MatSortModule,
  MatTableModule
} from '@angular/material';
import {ReactiveFormsModule} from '@angular/forms';
import {CashBooksGridComponent} from './cash-books-grid/cash-books-grid.component';
import {UpsertCashBookComponent} from './upsert-cash-book/upsert-cash-book.component';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {CashBookFieldsComponent} from './cash-book-fields/cash-book-fields.component';
import {RouterModule} from '@angular/router';
import {CreateCashBookDialogComponent} from './create-cash-book-dialog/create-cash-book-dialog.component';

@NgModule({
  declarations: [
    CashBooksComponent,
    CashBooksGridComponent,
    UpsertCashBookComponent,
    CashBookFieldsComponent,
    CreateCashBookDialogComponent
  ],
  entryComponents: [
    CreateCashBookDialogComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    MatTableModule,
    MatIconModule,
    MatDialogModule,
    MatSortModule,
    RefObjectSelectModule,
    CardViewModule
  ],
  exports: [
    CashBooksComponent
  ]
})
export class CashBooksModule {
}
