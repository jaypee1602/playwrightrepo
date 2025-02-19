import { provideHttpClient } from '@angular/common/http';
import { NgModule } from '@angular/core';
// eslint-disable-next-line max-len
import { FinancialAssetsDashboardCardComponent } from '@app/features/dashboard/dashboard-ref-object/financial-assets-wrapper/financial-assets-dashboard-card/financial-assets-dashboard-card.component';
import { FileUploadModule } from '@app/shared/components/file-upload/file-upload.module';
import { NumberInputModule } from '@app/shared/components/number-input/number-input.module';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { ImageCropperComponent } from 'ngx-image-cropper';
import { FinancialAssetsCardComponent } from './financial-assets-card/financial-assets-card.component';
import { FinancialAssetsImageCropperComponent } from './financial-assets-image-cropper/financial-assets-image-cropper.component';
import { FinancialAssetsRoutingModule } from './financial-assets-routing.module';
import { FinancialAssetsSidebarNgComponent } from './financial-assets-sidebar-ng/financial-assets-sidebar-ng.component';
import { FinancialAssetsSidebarComponent } from './financial-assets-sidebar/financial-assets-sidebar.component';
import { FinancialAssetsComponent } from './financial-assets.component';

@NgModule({
  declarations: [
    FinancialAssetsSidebarComponent,
    FinancialAssetsImageCropperComponent,
    FinancialAssetsCardComponent,
    FinancialAssetsComponent,
  ],
  imports: [
    SharedModule,
    FinancialAssetsRoutingModule,
    FinancialAssetsSidebarNgComponent,
    FinancialAssetsDashboardCardComponent,
    NumberInputModule,
    RefObjectSelectModule,
    FileUploadModule,
    ImageCropperComponent,
  ],
  providers: [provideHttpClient()],
})
export class FinancialAssetsModule {}
