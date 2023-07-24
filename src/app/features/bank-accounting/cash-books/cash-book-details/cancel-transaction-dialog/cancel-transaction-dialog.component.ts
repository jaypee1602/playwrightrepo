import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'do-cancel-transaction-dialog',
  templateUrl: './cancel-transaction-dialog.component.html',
})
export class CancelTransactionDialogComponent {
  cancelText = '';

  @Output() cancelTransactionClick = new EventEmitter<{ cancelText: string }>();

  onCommentChange(cancelText: string): void {
    this.cancelText = cancelText;
  }

  onSave(): void {
    const { cancelText } = this;
    this.cancelTransactionClick.emit({ cancelText });
  }
}
