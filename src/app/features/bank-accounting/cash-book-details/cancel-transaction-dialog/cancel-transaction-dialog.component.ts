import {Component, EventEmitter, OnInit, Output} from '@angular/core';

@Component({
  selector: 'do-cancel-transaction-dialog',
  templateUrl: './cancel-transaction-dialog.component.html'
})
export class CancelTransactionDialogComponent implements OnInit {

  cancelText: string = '';

  @Output() onCancelTransactionClick = new EventEmitter<any>();

  constructor() {
  }

  ngOnInit() {
  }

  onCommentChange(cancelText) {
    this.cancelText = cancelText.target.value;
  }

  onSave() {
    const {cancelText} = this;
    this.onCancelTransactionClick.emit({cancelText});
  }

}
