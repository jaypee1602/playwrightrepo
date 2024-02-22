import { NgModule } from '@angular/core';
import { CategoriesSelectModule } from '@app/shared/components/categories-select/categories-select.module';
import { DocumentDialogModule } from '@app/shared/components/document-dialog/document-dialog.module';
import { FinancialAssetsSelectModule } from '@app/shared/components/financial-assets-select/financial-assets-select.module';
import { ScheduleGridModule } from '@app/shared/components/forms/payment-scheduler-form/schedule-grid/schedule-grid.module';
import { PartnersSelectModule } from '@app/shared/components/partners-select/partners-select.module';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { StatusSelectModule } from '@app/shared/components/status-select/status-select.module';
import { UsersSelectModule } from '@app/shared/components/users-select/users-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { DocumentsGridComponent } from './documents-grid/documents-grid.component';
import { DocumentsComponent } from './documents.component';

@NgModule({
  declarations: [DocumentsComponent, DocumentsGridComponent],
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
    FinancialAssetsSelectModule,
  ],
})
export class DocumentsModule {}
