import {NgModule} from '@angular/core';
import {DocumentsComponent} from './documents.component';
import {DocumentsGridComponent} from './documents-grid/documents-grid.component';
import {CategoriesSelectModule} from '@app/components/categories-select/categories-select.module';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {PartnersSelectModule} from '@app/components/partners-select/partners-select.module';
import {ButtonModule} from '@app/components/button/button.module';
import {DocumentDialogModule} from '@app/components/document-dialog/document-dialog.module';
import {DocumentDialogComponent} from '@app/components/document-dialog/document-dialog.component';
import {StatusSelectModule} from '@app/components/status-select/status-select.module';
import {UsersSelectModule} from '@app/components/users-select/users-select.module';
import {SharedModule} from '@app/shared/shared.module';
import {SummaryDialogComponent} from './summary-dialog/summary-dialog.component';
import {ScheduleGridModule} from '@app/components/forms/payment-scheduler-form/schedule-grid/schedule-grid.module';

@NgModule({
  declarations: [DocumentsComponent, DocumentsGridComponent, SummaryDialogComponent],
  entryComponents: [DocumentDialogComponent, SummaryDialogComponent],
  imports: [
    SharedModule,
    CategoriesSelectModule,
    RefObjectSelectModule,
    PartnersSelectModule,
    UsersSelectModule,
    StatusSelectModule,
    ButtonModule,
    DocumentDialogModule,
    ScheduleGridModule
  ]
})
export class DocumentsModule {
}
