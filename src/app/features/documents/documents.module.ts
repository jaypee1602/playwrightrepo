import { NgModule } from '@angular/core';
import { CategoriesSelectModule } from '@app/components/categories-select/categories-select.module';
import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { PartnersSelectModule } from '@app/components/partners-select/partners-select.module';
import { DocumentDialogModule } from '@app/components/document-dialog/document-dialog.module';
import { DocumentDialogComponent } from '@app/components/document-dialog/document-dialog.component';
import { StatusSelectModule } from '@app/components/status-select/status-select.module';
import { UsersSelectModule } from '@app/components/users-select/users-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { ScheduleGridModule } from '@app/components/forms/payment-scheduler-form/schedule-grid/schedule-grid.module';
import { TealUIModule } from '@teal-ui';
import { SummaryDialogComponent } from './summary-dialog/summary-dialog.component';
import { DocumentsGridComponent } from './documents-grid/documents-grid.component';
import { DocumentsComponent } from './documents.component';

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
    DocumentDialogModule,
    ScheduleGridModule,
    TealUIModule,
  ],
})
export class DocumentsModule {}
