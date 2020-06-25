import {Component, EventEmitter, OnInit, Output} from '@angular/core';

@Component({
  selector: 'do-pause-dialog',
  templateUrl: './pause-dialog.component.html'
})
export class PauseDialogComponent implements OnInit {

  commentText = '';

  @Output() onSaveClick = new EventEmitter<any>();

  constructor() {
  }

  ngOnInit() {
  }

  onCommentChange(commentText) {
    this.commentText = commentText;
  }

  onSave() {
    this.onSaveClick.emit({commentText: this.commentText});
  }

}
