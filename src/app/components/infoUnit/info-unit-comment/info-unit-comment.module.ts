import {NgModule} from '@angular/core';
import {InfoUnitCommentContainer} from './info-unit-comment.container';
import {CommentDialogComponent} from './comment-dialog/comment-dialog.component';
import {CommentFormModule} from '@app/components/forms/comment-form/comment-form.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    InfoUnitCommentContainer,
    CommentDialogComponent
  ],
  entryComponents: [
    CommentDialogComponent
  ],
  imports: [
    SharedModule,
    CommentFormModule
  ],
  exports: [
    InfoUnitCommentContainer
  ]
})
export class InfoUnitCommentModule {
}
