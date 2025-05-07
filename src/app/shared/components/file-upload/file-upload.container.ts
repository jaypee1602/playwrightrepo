import { Component, Input } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { UntilDestroy } from '@ngneat/until-destroy';
import { UploadDialogComponent } from './upload-dialog/upload-dialog.component';

@UntilDestroy()
@Component({
  selector: 'do-file-upload-container',
  templateUrl: './file-upload.container.html',
  styleUrls: ['./file-upload.container.scss'],
})
export class FileUploadContainerComponent {
  private dialogRef: MatDialogRef<UploadDialogComponent>;

  private SUPPORTED_TYPES = ['application/pdf', 'image/bmp', 'image/jpeg', 'image/png', 'image/tiff'];

  @Input() public hasDropzone = false;

  @Input() public isButtonView = false;

  @Input() public isButtonIcon = false;

  @Input() public header = false;

  @Input() public disabled: boolean;

  constructor(private dialogService: MatDialog) {}

  public onFileDropped(event: DragEvent): void {
    if (this.hasDropzone && !this.disabled) {
      // makes sure that we're dropping the supported file type
      const files = Array.from(event.dataTransfer.files).filter((file: { type: string }) =>
        this.SUPPORTED_TYPES.includes(file.type),
      );
      if (files.length) {
        this.openUploadDialog();
        this.dialogRef.componentInstance?.uploadZone(files);
      }
    }
  }

  protected openUploadDialog(): void {
    if (this.disabled) {
      return;
    }

    this.dialogRef = this.dialogService.open(UploadDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
    });
  }
}
