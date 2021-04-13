import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'do-pause-dialog',
  templateUrl: './pause-dialog.component.html',
})
export class PauseDialogComponent {
  commentText = '';

  @Output() saveClick = new EventEmitter<any>();

  onCommentChange(commentText) {
    this.commentText = commentText;
  }

  onSave() {
    this.saveClick.emit({ commentText: this.commentText });
  }
}
