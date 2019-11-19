import {Component, Inject, OnInit} from '@angular/core';
import {MAT_DIALOG_DATA} from '@angular/material';

declare interface DialogData {
  text: string;
  confirmButtonLabel?: string;
  cancelButtonLabel?: string;
  infoMode?: boolean;
}

@Component({
  selector: 'do-confirm-dialog',
  templateUrl: './confirm-dialog.component.html',
  styleUrls: ['./confirm-dialog.component.scss']
})
export class ConfirmDialogComponent implements OnInit {

  data = '';
  confirmButtonLabel = 'Bestätigen';
  cancelButtonLabel = 'Abbrechen';
  infoMode: boolean;

  constructor(@Inject(MAT_DIALOG_DATA) public dialogData: DialogData) {
    this.data = dialogData.text;
    this.infoMode = dialogData.infoMode;
    this.confirmButtonLabel = dialogData.confirmButtonLabel ? dialogData.confirmButtonLabel : this.confirmButtonLabel;
    this.cancelButtonLabel = dialogData.cancelButtonLabel ? dialogData.cancelButtonLabel : this.cancelButtonLabel;
  }

  ngOnInit() {
  }

}
