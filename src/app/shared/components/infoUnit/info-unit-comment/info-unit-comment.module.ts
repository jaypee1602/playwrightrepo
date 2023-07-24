import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { InfoUnitCommentContainer } from './info-unit-comment.container';
import { CommentDialogComponent } from './comment-dialog/comment-dialog.component';

@NgModule({
  declarations: [InfoUnitCommentContainer, CommentDialogComponent],
  imports: [SharedModule, TealUIModule],
  exports: [InfoUnitCommentContainer],
})
export class InfoUnitCommentModule {}
