import { ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import {
  AttachedInformationUnit,
  FinancialAsset,
  FinancialAssetType,
  FinancialAssetTypeEnum,
} from '@app/shared/models';
import { FinancialAssetsFacadeService } from '@app/shared/services/facade/financial-assets-facade.service';
import { UploadService } from '@app/shared/services/local/upload.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { NotificationService } from '@app/shared/services/local';

@UntilDestroy()
@Component({
  selector: 'do-financial-assets-sidebar',
  templateUrl: './financial-assets-sidebar.component.html',
  styleUrls: ['./financial-assets-sidebar.component.scss'],
})
export class FinancialAssetsSidebarComponent implements OnInit {
  @Input() set activeFinancialAsset(asset: FinancialAsset) {
    this.selectedAsset = asset;
    this.selectedAssetType = asset?.type || null;
    if (asset) {
      this.clearFiles();
      this.financialAssetForm?.patchValue(asset);
      this.isMarketValueManuallyChanged = true;
      this.cdr.detectChanges();
      if (asset?.attachedInformationUnits?.length) {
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

  public documentsToUpload: File[] = []; // you need to handle clear cases for this array(after save and stuff)

  public documentsUploaded: AttachedInformationUnit[] = [];

  constructor(
    private fb: FormBuilder,
    private financialAssetsFacadeService: FinancialAssetsFacadeService,
    private cdr: ChangeDetectorRef,
    private uploadService: UploadService,
    private notificationService: NotificationService,
  ) {}

  ngOnInit(): void {
    this.financialAssetForm = this.fb.group({
      refObjectId: [null, Validators.required],
      name: ['', Validators.required],
      type: [null, Validators.required],
      marketValue: [null],
      acquisitionValue: [null, Validators.required],
    });

    this.financialAssetsFacadeService
      .getFinAssetAfterUpdate()
      .pipe(untilDestroyed(this))
      .subscribe((asset) => {
        if (asset?.id) {
          if (this.documentsToUpload.length === 0) {
            this.resetForm();
            this.notificationService.open('Financial asset created successfully');
          }
          const uploadFilesObs = this.uploadService.uploadFiles({
            files: this.documentsToUpload,
            infoUnitCreateDTO: {
              financialAssetId: asset?.id,
              attachToFinancialAsset: true,
              refObjectId: asset.refObjectId,
            },
          });
          uploadFilesObs.forEach((fileState, index) => {
            fileState.pipe(untilDestroyed(this)).subscribe((file) => {
              if (index === uploadFilesObs.length - 1) {
                this.notificationService.open('Financial asset created successfully');
                this.financialAssetsFacadeService.fetchFinancialAssets(null, null, false);
                this.resetForm();
              }
            });
          });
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
    this.clearFiles();
  }

  public clearFiles(): void {
    this.documentsToUpload = [];
    this.documentsUploaded = [];
  }

  public onSave(): void {
    this.uploading = true;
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

  onSelectFiles(files: File[]): void {
    if (files?.length) {
      this.filesChanged = true;
      // locally selecting files
      this.documentsToUpload = [...files];
    }
  }
}
