import { NgModule } from '@angular/core';
import { NumberInputModule } from '@app/shared/components/number-input/number-input.module';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { FileUploadModule } from '@app/shared/components/file-upload/file-upload.module';
import { ImageCropperComponent } from 'ngx-image-cropper';
import { provideHttpClient } from '@angular/common/http';
import { FinancialAssetsImageCropperComponent } from './financial-assets-image-cropper/financial-assets-image-cropper.component';
import { FinancialAssetsCardComponent } from './financial-assets-card/financial-assets-card.component';
import { FinancialAssetsRoutingModule } from './financial-assets-routing.module';
import { FinancialAssetsSidebarComponent } from './financial-assets-sidebar/financial-assets-sidebar.component';
import { FinancialAssetsComponent } from './financial-assets.component';
import { FinancialAssetsSidebarNgComponent } from './financial-assets-sidebar-ng/financial-assets-sidebar-ng.component';
// eslint-disable-next-line max-len
import { FinancialAssetsDashboardCardComponent } from '../dashboard/dashboard-ref-object/financial-assets-wrapper/financial-assets-dashboard-card/financial-assets-dashboard-card.component';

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
export class FinancialAssetsModule { }
