import { provideHttpClient } from '@angular/common/http';
import { NgModule } from '@angular/core';

import { FileUploadModule } from '@app/shared/components/file-upload/file-upload.module';
import { NumberInputModule } from '@app/shared/components/number-input/number-input.module';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { ImageCropperComponent } from 'ngx-image-cropper';
import { FinancialAssetsImageCropperComponent } from './financial-assets-image-cropper/financial-assets-image-cropper.component';
import { FinancialAssetsRoutingModule } from './financial-assets-routing.module';

@NgModule({
  declarations: [
    FinancialAssetsImageCropperComponent,
  ],
  imports: [
    SharedModule,
    FinancialAssetsRoutingModule,
    NumberInputModule,
    RefObjectSelectModule,
    FileUploadModule,
    ImageCropperComponent,
  ],
  providers: [provideHttpClient()],
})
export class FinancialAssetsModule {}
