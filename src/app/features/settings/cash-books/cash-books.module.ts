import { NgModule } from '@angular/core';
import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { CardViewModule } from '@app/components/card-view/card-view.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { CashBooksComponent } from './cash-books.component';
import { CashBooksGridComponent } from './cash-books-grid/cash-books-grid.component';
import { CashBookFieldsComponent } from './cash-book-fields/cash-book-fields.component';
import { UpsertCashBookDialogComponent } from './upsert-cash-book-dialog/upsert-cash-book-dialog.component';

@NgModule({
  declarations: [
    CashBooksComponent,
    CashBooksGridComponent,
    CashBookFieldsComponent,
    UpsertCashBookDialogComponent,
  ],
  entryComponents: [UpsertCashBookDialogComponent],
  imports: [SharedModule, RefObjectSelectModule, CardViewModule, TealUIModule],
  exports: [CashBooksComponent],
})
export class CashBooksModule {}
