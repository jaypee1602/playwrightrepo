import {Component, OnInit, Output, Input, EventEmitter} from '@angular/core';

@Component({
  selector: 'do-forward-dialog',
  templateUrl: './forward-dialog.component.html',
  styleUrls: ['./forward-dialog.component.scss']
})
export class ForwardDialogComponent implements OnInit {
  @Output() onSaveClick = new EventEmitter<any>();
  @Input() isLoading: boolean;

  processingUserIds = [];
  note: string;

  constructor() {
  }

  ngOnInit() {
  }

  onSelectUsers(userIds) {
    this.processingUserIds = userIds;
  }

  onCommentChange(note) {
    this.note = note.target.value;
  }

  onSave(){
    const { note, processingUserIds } = this;
    this.onSaveClick.emit({ note, processingUserIds });
  }

}
