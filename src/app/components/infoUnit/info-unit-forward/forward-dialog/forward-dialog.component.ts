import {Component, OnInit, Output, EventEmitter, Optional, Inject} from '@angular/core';
import {MAT_DIALOG_DATA} from '@angular/material/dialog';

@Component({
  selector: 'do-forward-dialog',
  templateUrl: './forward-dialog.component.html'
})
export class ForwardDialogComponent implements OnInit {

  @Output() onSaveClick = new EventEmitter<any>();

  processingUserIds = [];
  commentText = '';

  constructor(@Optional() @Inject(MAT_DIALOG_DATA) public selectedProcessingUserIds: number[]) {}

  ngOnInit() {
  }

  onSelectUsers(users) {
    this.processingUserIds = users.map(user => user.id);
  }

  onCommentChange(commentText) {
    this.commentText = commentText;
  }

  onSave() {
    const {commentText, processingUserIds} = this;
    this.onSaveClick.emit({commentText, processingUserIds});
  }

}
