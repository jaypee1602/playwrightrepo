import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { UploadButtonModule } from '@app/shared/components/upload-button/upload-button.module';
import { MappingSelectModule } from '@app/shared/components/mapping-select/mapping-select.module';
import { TealUIModule } from '@teal-ui';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { ImportDatevComponent } from './import-datev.component';
import { CostCenterDialogComponent } from './cost-center-dialog/cost-center-dialog.component';
import { MappingNameDialogComponent } from './mapping-name-dialog/mapping-name-dialog.component';
import { ImportContainersGridComponent } from './import-containers-grid/import-containers-grid.component';
import { ImportMappingsGridComponent } from './import-mappings-grid/import-mappings-grid.component';

@NgModule({
  declarations: [
    ImportDatevComponent,
    CostCenterDialogComponent,
    MappingNameDialogComponent,
    ImportContainersGridComponent,
    ImportMappingsGridComponent,
  ],
  imports: [RefObjectSelectModule, SharedModule, UploadButtonModule, MappingSelectModule, TealUIModule],
  exports: [ImportDatevComponent],
})
export class ImportDatevModule {}
