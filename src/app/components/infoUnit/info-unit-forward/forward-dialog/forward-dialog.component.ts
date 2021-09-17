import { Component, Output, EventEmitter, Optional, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { User } from '@app/core/models';

@Component({
  selector: 'do-forward-dialog',
  templateUrl: './forward-dialog.component.html',
})
export class ForwardDialogComponent {
  @Output() saveClick = new EventEmitter<{ commentText: string; processingUserIds: number[] }>();

  processingUserIds = [];

  commentText = '';

  constructor(
    @Optional()
    @Inject(MAT_DIALOG_DATA)
    public selectedProcessingUserIds: number[],
  ) {}

  onSelectUsers(users: User[]): void {
    this.processingUserIds = users.map((user) => user.id);
  }

  onCommentChange(commentText: string): void {
    this.commentText = commentText;
  }

  onSave(): void {
    const { commentText, processingUserIds } = this;
    this.saveClick.emit({ commentText, processingUserIds });
  }
}
