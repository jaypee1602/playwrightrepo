import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { TextareaFieldModule } from '@app/shared/components/forms/textarea-field/textarea-field.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';

export enum CancelAssetUpdateAction {
  DISCARD = 'discardChanges',
  KEEP = 'keepChanges',
}

@Component({
  selector: 'do-cancel-asset-update-dialog',
  standalone: true,
  imports: [CommonModule, SharedModule, TextareaFieldModule, TealUIModule],
  templateUrl: './cancel-asset-update.dialog.component.html',
  styleUrls: ['./cancel-asset-update.dialog.component.scss'],
})
export class CancelAssetUpdateDialogComponent {
  public cancelAssetUpdateActionEnum = CancelAssetUpdateAction;

  @Output() cancelAssetUpdateClick = new EventEmitter<string>();

  onLeave(action: CancelAssetUpdateAction): void {
    this.cancelAssetUpdateClick.emit(action);
  }
}
