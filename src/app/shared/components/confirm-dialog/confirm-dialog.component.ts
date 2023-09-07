import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { routesList } from '@app/shared/constants';

declare interface DialogData {
  text: string;
  linkObj: { linkText: string; linkParam: string; helpText: string };
  confirmButtonLabel?: string;
  cancelButtonLabel?: string;
  isInfoMode?: boolean;
  isLogoutMode?: boolean;
  customCancelButtonClass?: string;
  textContent?: string;
}

@Component({
  selector: 'do-confirm-dialog',
  templateUrl: './confirm-dialog.component.html',
})
export class ConfirmDialogComponent {
  title = '';

  linkObj = { linkText: '', linkParam: '', helpText: '' };

  confirmButtonLabel = 'Bestätigen';

  cancelButtonLabel = 'Abbrechen';

  cancelButtonClass = 'secondary';

  isInfoMode: boolean;

  isLogoutMode: boolean;

  routesList = routesList;

  textContent: string;

  constructor(
    @Inject(MAT_DIALOG_DATA) public dialogData: DialogData,
    public dialogRef: MatDialogRef<ConfirmDialogComponent>,
  ) {
    this.title = dialogData.text;
    this.linkObj = dialogData.linkObj;
    this.isInfoMode = dialogData.isInfoMode;
    this.isLogoutMode = dialogData.isLogoutMode;
    this.textContent = dialogData.textContent;
    this.confirmButtonLabel = dialogData.confirmButtonLabel
      ? dialogData.confirmButtonLabel
      : this.confirmButtonLabel;
    this.cancelButtonLabel = dialogData.cancelButtonLabel
      ? dialogData.cancelButtonLabel
      : this.cancelButtonLabel;
    this.cancelButtonClass = dialogData.customCancelButtonClass
      ? dialogData.customCancelButtonClass
      : this.cancelButtonClass;
  }
}
