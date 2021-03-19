import { Component, Input } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import * as actions from '@app/core/store/file-upload/file-upload.actions';
import { InfoUnitService } from '@app/core/services';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { UploadDialogComponent } from './upload-dialog/upload-dialog.component';

@UntilDestroy()
@Component({
  selector: 'do-file-upload-container',
  templateUrl: './file-upload.container.html',
  styleUrls: ['./file-upload.container.scss'],
})
export class FileUploadContainer {
  private dialogRef: MatDialogRef<UploadDialogComponent>;

  private SUPPORTED_TYPES = [
    'application/pdf',
    'image/bmp',
    'image/jpeg',
    'image/png',
    'image/tiff',
  ];

  @Input() hasDropzone = false;

  @Input() disabled: boolean;

  constructor(
    private dialogService: MatDialog,
    private store: Store<State>,
    private infoUnitService: InfoUnitService,
  ) {}

  fileDropped(event) {
    if (this.hasDropzone && !this.disabled) {
      // makes sure that we dropping the supported file type
      const files = Array.from(
        event.dataTransfer.files,
      ).filter((file: { type: string }) =>
        this.SUPPORTED_TYPES.includes(file.type),
      );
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
      panelClass: 'dialog-centered',
    });

    this.dialogRef.componentInstance.afterUpload
      .pipe(untilDestroyed(this))
      .subscribe(({ success, updateData, error }) => {
        if (success) {
          if (updateData.paid) {
            const {
              infoUnitIds,
              paid,
              paymentAccountId,
              paymentAccountType,
            } = updateData;
            this.infoUnitService
              .saveInfoUnits(infoUnitIds, {
                paid,
                paymentAccountId,
                paymentAccountType,
              })
              .pipe(untilDestroyed(this))
              .subscribe(() =>
                this.store.dispatch(
                  actions.uploadFilesSuccess({
                    successMessage: 'Uploaded successfully',
                  }),
                ),
              );
          } else {
            this.store.dispatch(
              actions.uploadFilesSuccess({
                successMessage: 'Uploaded successfully',
              }),
            );
          }
        } else {
          this.store.dispatch(
            actions.uploadFilesFail({ error: error.message }),
          );
        }

        this.dialogRef.close();
      });
  }
}
