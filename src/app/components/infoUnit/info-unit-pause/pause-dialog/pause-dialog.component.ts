import {Component, EventEmitter, OnInit, Output} from '@angular/core';

@Component({
  selector: 'do-pause-dialog',
  templateUrl: './pause-dialog.component.html',
  styleUrls: ['./pause-dialog.component.scss']
})
export class PauseDialogComponent implements OnInit {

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
