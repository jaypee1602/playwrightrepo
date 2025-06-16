import { NgModule } from '@angular/core';
import { MonthTabPanelModule } from '@app/shared/components/month-tab-panel/month-tab-panel.module';
import { SharedModule } from '@app/shared/shared.module';
import { DocumentAssignGridComponent } from '@app/features/bank-accounting/matching/document-assign/document-assign-grid/document-assign-grid.component';
import { DocumentAssignComponent } from '@app/features/bank-accounting/matching/document-assign/document-assign.component';
import {
  TealUIButtonComponent,
  TealUICursorPaginatorComponent,
  TealUIErrorComponent,
  TealUIHorizontalSelectBarComponent,
  TealUISpinnerComponent,
  TealUITooltipComponent,
} from '@teal-ui';

const COMPONENTS_TO_EXPORT = [DocumentAssignComponent, DocumentAssignGridComponent];

@NgModule({
  declarations: [...COMPONENTS_TO_EXPORT],
  exports: [...COMPONENTS_TO_EXPORT],
  imports: [
    SharedModule,
    MonthTabPanelModule,
    TealUIHorizontalSelectBarComponent,
    TealUISpinnerComponent,
    TealUIErrorComponent,
    TealUICursorPaginatorComponent,
    TealUIButtonComponent,
    TealUITooltipComponent,
  ],
})
export class DocumentAssignModule {}
