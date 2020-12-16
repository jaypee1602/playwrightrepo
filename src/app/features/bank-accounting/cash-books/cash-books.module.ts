import { RefObjectService } from './../../../core/services/ref-object.service';
import {NgModule} from '@angular/core';
import {CashBooksComponent} from './cash-books.component';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {CashBooksGridComponent} from './cash-books-grid/cash-books-grid.component';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {CashBookFieldsComponent} from './cash-book-fields/cash-book-fields.component';
import {UpsertCashBookDialogComponent} from './upsert-cash-book-dialog/upsert-cash-book-dialog.component';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    CashBooksComponent,
    CashBooksGridComponent,
    CashBookFieldsComponent,
    UpsertCashBookDialogComponent
  ],
  entryComponents: [
    UpsertCashBookDialogComponent
  ],
  imports: [
    SharedModule,
    RefObjectSelectModule,
    CardViewModule
  ],
  exports: [
    CashBooksComponent
  ]
})
export class CashBooksModule {
}
