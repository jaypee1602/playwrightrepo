import { ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import {
  AttachedInformationUnit,
  Categories,
  FinancialAsset,
  FinancialAssetType,
  FinancialAssetTypeEnum,
} from '@app/shared/models';
import { FinancialAssetsFacadeService } from '@app/shared/services/facade/financial-assets-facade.service';
import { UploadService } from '@app/shared/services/local/upload.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { ConfirmDialogService, NotificationService } from '@app/shared/services/local';
import { Actions, ofType } from '@ngrx/effects';
import { FinancialAssetsActions } from '@app/store/entities/financialAssets';
import { FinancialAssetsApiService } from '@app/shared/services/api';
import { TranslateService } from '@ngx-translate/core';
import { ImageCroppedEvent, LoadedImage } from 'ngx-image-cropper';
import { DomSanitizer } from '@angular/platform-browser';

@UntilDestroy()
@Component({
  selector: 'do-financial-assets-sidebar',
  templateUrl: './financial-assets-sidebar.component.html',
  styleUrls: ['./financial-assets-sidebar.component.scss'],
})
export class FinancialAssetsSidebarComponent implements OnInit {
  profilePictureUrl: string | ArrayBuffer;

  imageChangedEvent: any = '';

  croppedImage: any = '';

  @Input() set activeFinancialAsset(asset: FinancialAsset) {
    this.selectedAsset = asset;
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

  public profilePicture: File;

  public documentsUploaded: AttachedInformationUnit[] = [];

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
    private sanitizer: DomSanitizer,
  ) {}

  ngOnInit(): void {
    this.financialAssetForm = this.fb.group({
      refObjectId: [null, Validators.required],
      name: ['', Validators.required],
      type: [null, Validators.required],
      marketValue: [null],
      acquisitionValue: [null, Validators.required],
    });
    this.listenToActions();
    this.listenToActionSuccess();
  }

  fileChangeEvent(event: any): void {
    this.imageChangedEvent = event;
  }

  imageCropped(event: ImageCroppedEvent) {
    this.croppedImage = this.sanitizer.bypassSecurityTrustUrl(event.objectUrl);
    // event.blob can be used to upload the cropped image
  }

  imageLoaded(image: LoadedImage) {
    // show cropper
  }

  cropperReady() {
    // cropper ready
  }

  loadImageFailed() {
    // show message
  }

  listenToActionSuccess(): void {
    this.financialAssetsFacadeService
      .getFinAssetAfterUpdate()
      .pipe(untilDestroyed(this))
      .subscribe((asset) => {
        if (asset?.id) {
          const uploadFilesObs = this.uploadService.uploadFiles({
            files: this.documentsToUpload.filter((file) => !this.isOverSize(file.size)),
            infoUnitCreateDTO: {
              financialAssetId: asset?.id,
              attachToFinancialAsset: true,
              refObjectId: asset.refObjectId,
              category: Categories.IMPORTANT_DOCUMENT,
            },
          });

          if (this.profilePicture) {
            this.financialAssetsApiService
              .uploadProfilePicture(this.profilePicture, asset?.id)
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
        this.financialAssetForm.value,
        this.financialAssetForm.get('refObjectId').value,
        this.selectedAsset.id,
      );
    } else {
      this.financialAssetsFacadeService.createFinancialAsset(
        this.financialAssetForm.value,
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

  public onSelectProfile(files: File[]): void {
    this.financialAssetForm.markAsDirty();
    // eslint-disable-next-line prefer-destructuring
    this.profilePicture = files[0];
    const reader = new FileReader();
    reader.readAsDataURL(files[0]);
    reader.onload = (_event) => {
      this.profilePictureUrl = reader.result;
    };
  }

  public isOverSize(size: number): boolean {
    const sizeInMB = size / 1024 ** 2;
    return sizeInMB > 50;
  }

  public countOverSizedFiles(): number {
    return this.documentsToUpload.filter((file) => this.isOverSize(file.size)).length;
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
}
