import {Component, Input, OnDestroy, OnInit} from '@angular/core';
import {MatDialog, MatDialogRef} from '@angular/material';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {UploadDialogComponent} from './upload-dialog/upload-dialog.component';
import * as actions from '@app/core/store/file-upload/file-upload.actions';
import {InfoUnitService} from '@app/core/services';
import {Subscription} from 'rxjs';

@Component({
  selector: 'do-file-upload-container',
  templateUrl: './file-upload.container.html',
  styleUrls: ['./file-upload.container.scss']
})
export class FileUploadContainer implements OnInit, OnDestroy {

  private subscription: Subscription = new Subscription();
  private dialogRef: MatDialogRef<UploadDialogComponent>;
  private SUPPORTED_TYPES = [
    'application/pdf',
    'image/bmp',
    'image/jpeg',
    'image/png',
    'image/tiff'
  ];

  @Input() hasDropzone = false;
  @Input() disabled: boolean;

  constructor(
    private dialogService: MatDialog,
    private store: Store<State>,
    private infoUnitService: InfoUnitService
  ) {
  }

  ngOnInit() {
  }

  fileDropped(event) {
    if (this.hasDropzone) {
      // makes sure that we dropping the supported file type
      const files = Array.from(event.dataTransfer.files).filter((file: { type: string; }) => this.SUPPORTED_TYPES.includes(file.type));
      if (files.length > 0) {
        this.openUploadDialog();
        this.dialogRef.componentInstance.onSelectFiles(files);
      }
    }
  }

  openUploadDialog() {
    if (this.disabled) {
      return;
    }

    this.dialogRef = this.dialogService.open(UploadDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered'
    });

    this.dialogRef.componentInstance.afterUpload.subscribe(({success, updateData, error}) => {
      if (success) {
        if (updateData.paid) {
          const {infoUnitIds, paid, bankAccountId, cashBookId} = updateData;
          let paymentAccountId = {};
          if (bankAccountId) {
            paymentAccountId = {bankAccountId};
          } else if (cashBookId) {
            paymentAccountId = {cashBookId};
          }
          const saveInfoUnitSubscription = this.infoUnitService.saveInfoUnits(infoUnitIds, {paid, ...paymentAccountId}).subscribe(() =>
            this.store.dispatch(actions.uploadFilesSuccess({successMessage: 'Uploaded successfully'}))
          );
          this.subscription.add(saveInfoUnitSubscription);
        } else {
          this.store.dispatch(actions.uploadFilesSuccess({successMessage: 'Uploaded successfully'}));
        }
      } else {
        this.store.dispatch(actions.uploadFilesFail({error: error.message}));
      }

      this.dialogRef.close();
    });
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
