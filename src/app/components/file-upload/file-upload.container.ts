import {Component, OnDestroy, OnInit} from '@angular/core';
import {MatDialog} from '@angular/material';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {UploadDialogComponent} from './upload-dialog/upload-dialog.component';
import * as actions from '@app/core/store/file-upload/file-upload.actions';
import {InfoUnitService} from '@app/core/services';
import {Subscription} from 'rxjs';

@Component({
  selector: 'do-file-upload-container',
  templateUrl: './file-upload.container.html'
})
export class FileUploadContainer implements OnInit, OnDestroy {

  private subscription: Subscription = new Subscription();

  constructor(
    private dialog: MatDialog,
    private store: Store<State>,
    private infoUnitService: InfoUnitService
  ) {
  }

  ngOnInit() {
  }

  openUploadDialog() {
    const dialogRef = this.dialog.open(UploadDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered'
    });

    dialogRef.componentInstance.afterUpload.subscribe(({success, updateData, error}) => {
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
    });
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
