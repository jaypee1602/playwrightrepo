import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { InfoUnitCommentContainerComponent } from './info-unit-comment.container';
import { CommentDialogComponent } from './comment-dialog/comment-dialog.component';

@NgModule({
  declarations: [InfoUnitCommentContainerComponent, CommentDialogComponent],
  imports: [SharedModule, TealUIModule],
  exports: [InfoUnitCommentContainerComponent],
})
export class InfoUnitCommentModule {}
