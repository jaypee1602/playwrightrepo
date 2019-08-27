import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {InfoUnitPauseContainer} from './info-unit-pause.container';
import {PauseDialogComponent} from './pause-dialog/pause-dialog.component';
import {ButtonModule} from '@app/components/button/button.module';
import {CommentFormModule} from '@app/components/forms/comment-form/comment-form.module';
import {MatButtonModule, MatDialogModule} from '@angular/material';

@NgModule({
  declarations: [
    InfoUnitPauseContainer,
    PauseDialogComponent
  ],
  entryComponents: [
    PauseDialogComponent
  ],
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    ButtonModule,
    CommentFormModule
  ],
  exports: [
    InfoUnitPauseContainer
  ]
})
export class InfoUnitPauseModule {
}
