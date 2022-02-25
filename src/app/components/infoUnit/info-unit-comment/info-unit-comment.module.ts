import { NgModule } from '@angular/core';
import { CommentFormModule } from '@app/components/forms/comment-form/comment-form.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { InfoUnitCommentContainer } from './info-unit-comment.container';
import { CommentDialogComponent } from './comment-dialog/comment-dialog.component';

@NgModule({
  declarations: [InfoUnitCommentContainer, CommentDialogComponent],
  imports: [SharedModule, CommentFormModule, TealUIModule],
  exports: [InfoUnitCommentContainer],
})
export class InfoUnitCommentModule {}
