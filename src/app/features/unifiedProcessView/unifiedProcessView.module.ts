import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {UnifiedProcessViewComponent} from './unifiedProcessView.component';
import {FilePreviewModule} from '@app/components/file-preview/file-preview.module';
import {InfoUnitGridModule} from '@app/components/infoUnit/info-unit-grid/info-unit-grid.module';
import {InfoUnitFilePreviewModule} from '@app/components/infoUnit/info-unit-file-preview/info-unit-file-preview.module';
import {InfoUnitFormModule} from '@app/components/infoUnit/info-unit-form/info-unit-form.module';
import {InfoUnitCommentModule} from '@app/components/infoUnit/info-unit-comment/info-unit-comment.module';
import {InfoUnitForwardModule} from '@app/components/infoUnit/info-unit-forward/info-unit-forward.module';
import {InfoUnitPauseModule} from '@app/components/infoUnit/info-unit-pause/info-unit-pause.module';
import {ButtonModule} from '@app/components/button/button.module';
import {FileUploadModule} from '@app/components/file-upload/file-upload.module';
import {MatProgressSpinnerModule} from '@angular/material';

@NgModule({
  declarations: [
    UnifiedProcessViewComponent
  ],
  imports: [
    CommonModule,
    MatProgressSpinnerModule,
    FilePreviewModule,
    InfoUnitGridModule,
    InfoUnitFilePreviewModule,
    InfoUnitFormModule,
    InfoUnitCommentModule,
    InfoUnitForwardModule,
    InfoUnitPauseModule,
    ButtonModule,
    FileUploadModule
  ]
})
export class UnifiedProcessViewModule {
}
