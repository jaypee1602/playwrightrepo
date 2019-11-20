import {Component, OnInit} from '@angular/core';
import {MatDialog} from '@angular/material';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {UploadDialogComponent} from './upload-dialog/upload-dialog.component';
import * as actions from '@app/core/store/file-upload/file-upload.actions';

@Component({
  selector: 'do-file-upload-container',
  templateUrl: './file-upload.container.html'
})
export class FileUploadContainer implements OnInit {

  constructor(
    private dialog: MatDialog,
    private store: Store<State>
  ) {
  }

  ngOnInit() {
  }

  openUploadDialog() {
    const dialogRef = this.dialog.open(UploadDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered'
    });

    dialogRef.componentInstance.afterUpload.subscribe(({success, error}) => {
      if (success) {
        this.store.dispatch(actions.uploadFilesSuccess({successMessage: 'Uploaded successfully'}));
      } else {
        this.store.dispatch(actions.uploadFilesFail({error: error.message}));
      }
    });
  }
}
