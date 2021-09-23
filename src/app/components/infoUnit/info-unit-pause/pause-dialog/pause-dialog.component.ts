import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'do-pause-dialog',
  templateUrl: './pause-dialog.component.html',
})
export class PauseDialogComponent {
  commentText = '';

  @Output() saveClick = new EventEmitter<{ commentText: string }>();

  onCommentChange(commentText: string): void {
    this.commentText = commentText;
  }

  onSave(): void {
    this.saveClick.emit({ commentText: this.commentText });
  }
}
