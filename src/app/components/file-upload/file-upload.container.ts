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

  @Input() hasDropzone = false;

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
      this.openUploadDialog();
      const files = event.dataTransfer.files;
      if (files.length > 0) {
        this.dialogRef.componentInstance.onSelectFiles(files);
      }
    }
  }

  openUploadDialog() {
    this.dialogRef = this.dialogService.open(UploadDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered'
    });

    this.dialogRef.componentInstance.afterUpload.subscribe(({success, updateData, error}) => {
      if (success) {
        if (updateData.prePaid || updateData.paymentAccountId) {
          const {infoUnitIds, prePaid, paymentAccountId} = updateData;
          const saveInfoUnitSubscription = this.infoUnitService.saveInfoUnits(infoUnitIds, {prePaid, paymentAccountId}).subscribe(() =>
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
