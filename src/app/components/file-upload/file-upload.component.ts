import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {MatDialog} from '@angular/material';
import {UploadDialogComponent} from './upload-dialog/upload-dialog.component';
import {Observable} from 'rxjs';

@Component({
  selector: 'do-file-upload',
  templateUrl: './file-upload.component.html',
  styleUrls: ['./file-upload.component.scss']
})
export class FileUploadComponent implements OnInit {

  @Input() isLoading$: Observable<boolean>;
  @Input() errorMessage$: Observable<string>;

  @Output() uploadFiles = new EventEmitter();

  constructor(private dialog: MatDialog) {
  }

  ngOnInit() {
  }

  openUploadDialog() {
    const dialogRef = this.dialog.open(UploadDialogComponent, {
      maxWidth: '450px',
      panelClass: 'dialog-centered',
      data: {
        isLoading$: this.isLoading$,
        errorMessage$: this.errorMessage$
      }
    });

    dialogRef.componentInstance.submitUpload.subscribe(result => {
      this.uploadFiles.emit(result);
    });
  }
}
