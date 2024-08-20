import { NgModule } from '@angular/core';
import { NumberInputModule } from '@app/shared/components/number-input/number-input.module';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { FileUploadModule } from '@app/shared/components/file-upload/file-upload.module';
import { ImageCropperComponent } from 'ngx-image-cropper';
import { FinancialAssetsImageCropperComponent } from './financial-assets-image-cropper/financial-assets-image-cropper.component';
import { FinancialAssetsCardComponent } from './financial-assets-card/financial-assets-card.component';
import { FinancialAssetsRoutingModule } from './financial-assets-routing.module';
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
    NumberInputModule,
    RefObjectSelectModule,
    FileUploadModule,
    ImageCropperComponent,
  ],
})
export class FinancialAssetsModule {}
