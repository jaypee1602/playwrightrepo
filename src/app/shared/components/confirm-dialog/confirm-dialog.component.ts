import {Component, Inject, OnInit} from '@angular/core';
import {MAT_DIALOG_DATA} from '@angular/material';
import {routesList} from '@app/constants';

declare interface DialogData {
  text: string;
  linkObj: {linkText: string, linkParam: string, helpText: string};
  confirmButtonLabel?: string;
  cancelButtonLabel?: string;
  infoMode?: boolean;
}

@Component({
  selector: 'do-confirm-dialog',
  templateUrl: './confirm-dialog.component.html'
})
export class ConfirmDialogComponent implements OnInit {

  title = '';
  linkObj = {linkText: '', linkParam: '', helpText: ''};
  confirmButtonLabel = 'Bestätigen';
  cancelButtonLabel = 'Abbrechen';
  infoMode: boolean;
  routesList = routesList;

  constructor(@Inject(MAT_DIALOG_DATA) public dialogData: DialogData) {
    this.title = dialogData.text;
    this.linkObj = dialogData.linkObj;
    this.infoMode = dialogData.infoMode;
    this.confirmButtonLabel = dialogData.confirmButtonLabel ? dialogData.confirmButtonLabel : this.confirmButtonLabel;
    this.cancelButtonLabel = dialogData.cancelButtonLabel ? dialogData.cancelButtonLabel : this.cancelButtonLabel;
  }

  ngOnInit() {
  }

}
