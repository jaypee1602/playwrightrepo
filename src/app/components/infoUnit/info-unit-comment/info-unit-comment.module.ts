import { NgModule } from '@angular/core';
import { CommentFormModule } from '@app/components/forms/comment-form/comment-form.module';
import { SharedModule } from '@app/shared/shared.module';
import { InfoUnitCommentContainer } from './info-unit-comment.container';
import { CommentDialogComponent } from './comment-dialog/comment-dialog.component';

@NgModule({
  declarations: [InfoUnitCommentContainer, CommentDialogComponent],
  entryComponents: [CommentDialogComponent],
  imports: [SharedModule, CommentFormModule],
  exports: [InfoUnitCommentContainer],
})
export class InfoUnitCommentModule {}
