import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'do-cancel-transaction-dialog',
  templateUrl: './cancel-transaction-dialog.component.html',
})
export class CancelTransactionDialogComponent {
  cancelText = '';

  @Output() onCancelTransactionClick = new EventEmitter<any>();

  onCommentChange(cancelText) {
    this.cancelText = cancelText.target.value;
  }

  onSave() {
    const { cancelText } = this;
    this.onCancelTransactionClick.emit({ cancelText });
  }
}
