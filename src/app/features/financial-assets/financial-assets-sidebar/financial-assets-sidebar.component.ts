import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import {
  AttachedInformationUnit,
  Categories,
  FinancialAsset,
  FinancialAssetType,
  FinancialAssetTypeEnum,
} from '@app/shared/models';
import { FinancialAssetsApiService } from '@app/shared/services/api';
import { FinancialAssetsFacadeService } from '@app/shared/services/facade/financial-assets-facade.service';
import { ConfirmDialogService, LanguageService, NotificationService } from '@app/shared/services/local';
import { UploadService } from '@app/shared/services/local/upload.service';
import { FinancialAssetsActions } from '@app/store/entities/financialAssets';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Actions, ofType } from '@ngrx/effects';
import { TranslateService } from '@ngx-translate/core';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
// eslint-disable-next-line max-len
import { FinancialAssetsImageCropperComponent } from '@app/features/financial-assets/financial-assets-image-cropper/financial-assets-image-cropper.component';
import { DATE_FORMATS, LIMIT_INPUT_MAX_VALUE } from '@app/shared/constants';
import { datetime } from 'rrule';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';
import { Iso8601DatePipe } from '@app/shared/pipes/iso8601-date.pipe';

@UntilDestroy()
@Component({
  selector: 'do-financial-assets-sidebar',
  templateUrl: './financial-assets-sidebar.component.html',
  styleUrls: ['./financial-assets-sidebar.component.scss'],
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS },
    Iso8601DatePipe,
  ],
})
export class FinancialAssetsSidebarComponent implements OnInit {
  @ViewChild('acquisitionDateInput') acquisitionDateInput: ElementRef;

  @ViewChild('acquisitionLocationInput') acquisitionLocationInput: ElementRef;

  profilePictureUrl: SafeUrl;

  public dialogRef: MatDialogRef<FinancialAssetsImageCropperComponent>;

  private profilePictureName: string;

  public readonly limitInputMaxValue = LIMIT_INPUT_MAX_VALUE;

  public readonly limitInputMinValue = -LIMIT_INPUT_MAX_VALUE;

  @Input() set activeFinancialAsset(asset: FinancialAsset) {
    this.selectedAssetType = asset?.type || null;

    if (!this.uploading) {
      this.clearFiles();
    }

    if (asset) {
      this.financialAssetForm.markAsPristine();
      this.financialAssetForm?.patchValue(asset);
      this.isMarketValueManuallyChanged = true;
      this.cdr.detectChanges();
      if (asset?.attachedInformationUnits?.length) {
        this.documentsUploaded = [];
        asset.attachedInformationUnits.forEach((document) => {
          this.documentsUploaded.push({
            title: document.title,
            id: document.id,
          });
        });
      }
    } else {
      this.financialAssetForm?.reset();
      this.resetForm();
      this.isMarketValueManuallyChanged = false;
    }
    this.selectedAsset = asset;
  }

  @Output() private clearSelectAsset = new EventEmitter();

  @Output() private archiveAttempt = new EventEmitter<number>();

  public financialAssetForm: FormGroup;

  public readonly financialAssetTypeEnum = FinancialAssetTypeEnum;

  public selectedAsset: FinancialAsset = null;

  public selectedAssetType: FinancialAssetType = null;

  private isMarketValueManuallyChanged = false;

  public uploading: boolean;

  public filesChanged = false;

  public submitting = false;

  public documentsToUpload: File[] = []; // you need to handle clear cases for this array(after save and stuff)

  public profilePicture: File | Blob;

  public documentsUploaded: AttachedInformationUnit[] = [];

  public readonly financialAssetTypes = this.financialAssetsFacadeService.getFinancialAssetTypes();

  constructor(
    private fb: FormBuilder,
    private financialAssetsFacadeService: FinancialAssetsFacadeService,
    private financialAssetsApiService: FinancialAssetsApiService,
    private cdr: ChangeDetectorRef,
    private uploadService: UploadService,
    private actions$: Actions,
    private notificationService: NotificationService,
    private confirmDialogService: ConfirmDialogService,
    private translateService: TranslateService,
    private dialog: MatDialog,
    private sanitizer: DomSanitizer,
    private languageService: LanguageService,
    private iso8601DatePipe: Iso8601DatePipe,
  ) {}

  ngOnInit(): void {
    this.financialAssetForm = this.fb.group({
      refObjectId: [null, Validators.required],
      name: ['', Validators.required],
      type: [null, Validators.required],
      acquisitionDate: [null],
      acquisitionLocation: [null],
      description: [null],
      marketValue: [null],
      acquisitionValue: [null, Validators.required],
    });
    this.listenToActions();
    this.listenToActionSuccess();
  }

  public focusInputField(focusField: string): void {
    switch (focusField) {
      case 'acquisitionDate':
        if (this.acquisitionDateInput) {
          this.acquisitionDateInput.nativeElement.focus();
        }
        break;
      case 'acquisitionLocation':
        if (this.acquisitionLocationInput) {
          this.acquisitionLocationInput.nativeElement.focus();
        }
        break;
      default:
        break;
    }
  }

  listenToActionSuccess(): void {
    this.financialAssetsFacadeService
      .getFinAssetAfterUpdate()
      .pipe(untilDestroyed(this))
      .subscribe((asset) => {
        if (asset?.id) {
          const uploadFilesObs = this.uploadService.uploadFiles({
            files: this.documentsToUpload.filter((file) => !this.isFileSizeOver(file.size, 50)),
            infoUnitCreateDTO: {
              financialAssetId: asset?.id,
              attachToFinancialAsset: true,
              refObjectId: asset.refObjectId,
              category: Categories.IMPORTANT_DOCUMENT,
            },
          });

          if (this.profilePicture) {
            this.financialAssetsApiService
              .uploadProfilePicture(this.profilePicture, asset?.id, this.profilePictureName)
              .subscribe((res) => {
                this.uploadEachDocument(uploadFilesObs);
                if (uploadFilesObs.length === 0) {
                  this.notificationService.open('financialAssets.createdSuccess1');
                  this.financialAssetsFacadeService.fetchFinancialAssets(null, false, false);
                }
              });
          } else {
            this.uploadEachDocument(uploadFilesObs);
          }

          if (this.documentsToUpload.length === 0) {
            this.resetForm();
          }
        }
      });
  }

  uploadEachDocument(uploadFilesObs): void {
    const countOverSizeFiles = this.countOverSizedFiles();
    uploadFilesObs.forEach((fileState, index) => {
      fileState.pipe(untilDestroyed(this)).subscribe((file) => {
        if (index === uploadFilesObs.length + countOverSizeFiles - 1) {
          this.notificationService.open('financialAssets.createdSuccess2');
          this.financialAssetsFacadeService.fetchFinancialAssets(null, false, false);
          this.resetForm();
        }
      });
    });
  }

  public listenToActions(): void {
    this.actions$.pipe(ofType(FinancialAssetsActions.CreateFinancialAssetFail)).subscribe(() => {
      this.submitting = false;
    });

    this.actions$
      .pipe(
        ofType(
          FinancialAssetsActions.CreateFinancialAssetSuccess,
          FinancialAssetsActions.UpdateFinancialAssetSuccess,
        ),
      )
      .subscribe(() => {
        if (this.documentsToUpload.length === 0) {
          this.notificationService.open('financialAssets.createdSuccess1');
        }
      });
  }

  public archiveFinancialAsset(): void {
    this.archiveAttempt.emit(this.selectedAsset.id);
  }

  public cancelEdit(): void {
    this.documentsToUpload = [];
    this.clearSelectAsset.emit();
  }

  marketValueChange(event) {
    const marketValueControl = this.financialAssetForm.get('marketValue');
    const acquisitionValueControl = this.financialAssetForm.get('acquisitionValue');
    const marketValue = event?.target?.value;

    this.isMarketValueManuallyChanged = Boolean(marketValue);

    if (!this.isMarketValueManuallyChanged && acquisitionValueControl.value) {
      marketValueControl.setValue(acquisitionValueControl.value);
    }
  }

  acquisitionValueInput(event) {
    if (!this.isMarketValueManuallyChanged) {
      const marketValueControl = this.financialAssetForm.get('marketValue');
      const marketValue = event?.target?.value;
      marketValueControl.setValue(marketValue);
    }
  }

  public changeAssetType(type: FinancialAssetType) {
    this.selectedAssetType = type;
    this.financialAssetForm.get('type').setValue(type);
    this.financialAssetForm.get('type').markAsDirty();
  }

  public onSelectRefObject(refObjectId: number): void {
    this.financialAssetForm.get('refObjectId').setValue(refObjectId);
    this.financialAssetForm.get('refObjectId').markAsDirty();
  }

  public resetForm(): void {
    this.financialAssetForm?.reset();
    this.selectedAssetType = null;
    this.selectedAsset = null;
    this.submitting = false;
    this.uploading = false;
    this.clearFiles();
  }

  public clearFiles(): void {
    this.filesChanged = false;
    this.documentsToUpload = [];
    this.documentsUploaded = [];
    this.clearProfilePicture();
  }

  public clearProfilePicture(): void {
    this.profilePicture = undefined;
    this.profilePictureUrl = undefined;
  }

  public onSave(): void {
    this.submitting = true;
    if (this.documentsToUpload.length > this.countOverSizedFiles()) {
      this.uploading = true;
    }
    if (this.selectedAsset) {
      this.financialAssetsFacadeService.updateFinancialAsset(
        this.getFormattedFinAssetFormValue(),
        this.financialAssetForm.get('refObjectId').value,
        this.selectedAsset.id,
      );
    } else {
      this.financialAssetsFacadeService.createFinancialAsset(
        this.getFormattedFinAssetFormValue(),
        this.financialAssetForm.get('refObjectId').value,
      );
    }
  }

  public removeLocalDocument(documentName: string): void {
    this.documentsToUpload = this.documentsToUpload?.filter((document) => document.name !== documentName);
  }

  public onSelectFiles(files: File[]): void {
    if (files?.length) {
      this.financialAssetForm.markAsDirty();
      this.filesChanged = true;
      this.documentsToUpload = [...this.documentsToUpload, ...files];
    }
  }

  public onSelectProfile(files: File[], event): void {
    const originFile = files[0];
    this.financialAssetForm.markAsDirty();
    this.profilePictureName = originFile.name;
    const reader = new FileReader();
    reader.readAsDataURL(originFile);
    reader.onload = (_event) => {
      if (this.isFileSizeOver(originFile.size, 5)) {
        this.uploadService.compressImage(_event.target.result as string, files[0]).then((compressedFile) => {
          this.cropCompressedImage(compressedFile, event);
        });
      } else {
        this.cropCompressedImage(originFile, event);
      }
    };
  }

  cropCompressedImage(compressedFile: File, event) {
    const reader = new FileReader();
    reader.readAsDataURL(compressedFile);
    reader.onload = (_event) => {
      this.openCropperDialog(event, reader.result);
    };
  }

  openCropperDialog(
    globalEvent: GlobalEventHandlers = undefined,
    imageUrl: string | ArrayBuffer = undefined,
  ) {
    this.dialogRef = this.dialog.open(FinancialAssetsImageCropperComponent, {
      width: '500px',
      maxWidth: '500px',
      data: {
        profilePictureUrl: imageUrl,
        selectedAsset: this.selectedAsset,
        imageChangedEvent: globalEvent,
      },
    });
    this.dialogRef.componentInstance.crop.pipe(untilDestroyed(this)).subscribe(({ event }) => {
      this.profilePictureUrl = this.sanitizer.bypassSecurityTrustUrl(event.objectUrl);
      this.profilePicture = event.blob;
      this.dialogRef.close();
    });
  }

  public isFileSizeOver(fileSize: number, overSizeInMB: number): boolean {
    const fileSizeInMB = fileSize / 1024 ** 2;
    return fileSizeInMB > overSizeInMB;
  }

  public countOverSizedFiles(): number {
    return this.documentsToUpload.filter((file) => this.isFileSizeOver(file.size, 50)).length;
  }

  onDateChange(event: MatDatepickerInputEvent<Date>) {
    const acquisitionDateControl = this.financialAssetForm.get('acquisitionDate');
    const selectedDate = event.value;
    acquisitionDateControl?.setValue(this.iso8601DatePipe.transform(selectedDate));
  }

  deleteImage() {
    if (this.profilePicture) {
      this.clearProfilePicture();
    } else if (this.selectedAsset?.id) {
      this.confirmDialogService
        .open(
          this.translateService.instant('financialAssets.confirmDeletePicture'),
          this.translateService.instant('views.dialogues.confirmButtonLabel'),
          this.translateService.instant('views.dialogues.cancelButtonLabel'),
          'dialog-danger',
        )
        .subscribe((value) => {
          if (value) {
            this.financialAssetsFacadeService.deleteProfilePicture(this.selectedAsset.id);
          }
        });
    }
  }

  private getFormattedFinAssetFormValue() {
    return {
      ...this.financialAssetForm.value,
      marketValue: this.languageService.transformNumberBasedOnLang(
        this.financialAssetForm.get('marketValue').value,
      ),
      acquisitionValue: this.languageService.transformNumberBasedOnLang(
        this.financialAssetForm.get('acquisitionValue').value,
      ),
    };
  }

  protected readonly datetime = datetime;
}
