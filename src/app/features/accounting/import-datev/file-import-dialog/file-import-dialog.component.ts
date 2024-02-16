import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FileUploadModule } from '@app/shared/components/file-upload/file-upload.module';
import { DATE_FORMATS_YEAR_FIRST } from '@app/shared/constants';
import { State } from '@app/shared/models';
import { SharedModule } from '@app/shared/shared.module';
import { EntityActions } from '@app/store/entities';
import { Store } from '@ngrx/store';

@Component({
  selector: 'do-file-import-dialog',
  templateUrl: './file-import-dialog.component.html',
  styleUrls: ['./file-import-dialog.component.scss'],
  standalone: true,
  imports: [FileUploadModule, SharedModule],
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS_YEAR_FIRST },
  ],
})
export class FileImportDialogComponent implements OnInit {
  @Output() public mapperInfo = new EventEmitter<{
    serviceDateStart: string;
    serviceDateEnd: string;
    name: string;
  }>();

  public mappingInputForm: FormGroup;

  public files: File[];

  constructor(
    @Inject(MAT_DIALOG_DATA) private refObjectIdData: { refObjectId: number },
    private store: Store<State>,
    private dialogRef: MatDialogRef<FileImportDialogComponent>,
    private fb: FormBuilder,
  ) {}

  ngOnInit(): void {
    this.initMappingInputForm();
  }

  public onSelectFiles(files: File[]): void {
    this.files = files;
  }

  public process(): void {
    this.mapperInfo.emit(this.mappingInputForm.value);
    this.store.dispatch(
      EntityActions.ImportContainersActions.ImportDataLoad({
        refObjectId: this.refObjectIdData.refObjectId,
        file: this.files[0],
      }),
    );
  }

  public closeModal(): void {
    this.dialogRef?.close();
  }

  private initMappingInputForm(): void {
    this.mappingInputForm = this.fb.group({
      serviceDateStart: [null, Validators.required],
      serviceDateEnd: [null, Validators.required],
      name: [null, Validators.required],
    });
  }
}
