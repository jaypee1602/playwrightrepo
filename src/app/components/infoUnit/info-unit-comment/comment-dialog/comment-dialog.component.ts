import {Component, OnInit, Output, Input, EventEmitter} from '@angular/core';

@Component({
  selector: 'do-comment-dialog',
  templateUrl: './comment-dialog.component.html',
  styleUrls: ['./comment-dialog.component.scss']
})
export class CommentDialogComponent implements OnInit {

  note: string = '';

  @Output() onSaveClick = new EventEmitter<any>();

  constructor() {
  }

  ngOnInit() {
  }

  onCommentChange(note) {
    this.note = note.target.value;
  }

  onSave() {
    const {note} = this;
    this.onSaveClick.emit({note});
  }

}
