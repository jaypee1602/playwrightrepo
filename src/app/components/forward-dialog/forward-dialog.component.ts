import {Component, OnInit} from '@angular/core';

@Component({
  selector: 'do-forward-dialog',
  templateUrl: './forward-dialog.component.html',
  styleUrls: ['./forward-dialog.component.scss']
})
export class ForwardDialogComponent implements OnInit {

  userIds = [];
  note: string;

  constructor() {
  }

  ngOnInit() {
  }

  onSelectUsers(userIds) {
    this.userIds = userIds;
  }

  onCommentChange(note) {
    this.note = note.target.value;
  }

}
