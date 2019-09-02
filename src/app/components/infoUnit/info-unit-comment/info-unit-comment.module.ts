import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {InfoUnitCommentContainer} from './info-unit-comment.container';
import {ButtonModule} from '@app/components/button/button.module';
import {CommentDialogComponent} from './comment-dialog/comment-dialog.component';
import {MatButtonModule, MatDialogModule} from '@angular/material';
import {ReactiveFormsModule} from '@angular/forms';
import {CommentFormModule} from '@app/components/forms/comment-form/comment-form.module';

@NgModule({
  declarations: [
    InfoUnitCommentContainer,
    CommentDialogComponent
  ],
  entryComponents: [
    CommentDialogComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    ButtonModule,
    CommentFormModule
  ],
  exports: [
    InfoUnitCommentContainer
  ]
})
export class InfoUnitCommentModule {
}
