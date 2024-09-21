import { CommonModule } from '@angular/common';
import {
  Component,
  computed,
  effect,
  ElementRef,
  Injector,
  input,
  OnInit,
  output,
  signal,
  untracked,
  ViewChild,
} from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import {
  Categories,
  FinancialAssetTypeEnum,
  FinancialAssetTypeObject,
  InformationUnit,
  UploadFileData,
} from '@app/shared/models';
import { Iso8601DatePipe } from '@app/shared/pipes/iso8601-date.pipe';
import { FinancialAssetsFacadeService } from '@app/shared/services/facade/financial-assets-facade.service';
import { UploadService } from '@app/shared/services/local/upload.service';
import { SharedModule } from '@app/shared/shared.module';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { untilDestroyed } from '@ngneat/until-destroy';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { ConfirmDialogService, LanguageService, NotificationService } from '@app/shared/services/local';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DATE_FORMATS } from '@app/shared/constants';
import {
  FinancialAssetCreateResponse,
  FinancialAsset,
  FinancialAssetUpdateInput,
  StandardFinancialAsset,
  StandardFinancialAssetOutput,
  InstitutionalFinancialAsset,
} from '@app/shared/grapql/graphql-types/financial-assets.graphql-type';
import { FinancialAssetsGraphqlService } from '@app/shared/services/graphql/financial-assets.graphql.service';
import {
  FinancialAssetsApiService,
  GeneralApiService,
  InformationUnitsApiService,
} from '@app/shared/services/api';
import { concatMap, forkJoin, from, map, Observable } from 'rxjs';
import { InfoUnitFacadeService } from '@app/shared/services/facade';
import { FileUploadModule } from '@app/shared/components/file-upload/file-upload.module';
import { ImageCropperModule } from 'ngx-image-cropper';
import { HttpClient } from '@angular/common/http';
import { MutationResult } from 'apollo-angular';
import { FinancialAssetsImageCropperComponent } from '../financial-assets-image-cropper/financial-assets-image-cropper.component';
import { CancelAssetUpdateDialogComponent } from './dialog/cancel-asset-update.dialog.component';

@Component({
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    ReactiveFormsModule,
    SharedModule,
    RefObjectSelectModule,
    FileUploadModule,
    ImageCropperModule,
  ],
  selector: 'do-financial-assets-sidebar-ng',
  templateUrl: 'financial-assets-sidebar-ng.component.html',
  styleUrls: [
    './financial-assets-sidebar-ng.component.scss',
    '../../../../../projects/teal-ui/src/lib/button/button.component.scss',
  ],
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS },
    Iso8601DatePipe,
    HttpClient,
    UploadService,
  ],
})
export class FinancialAssetsSidebarNgComponent implements OnInit {
  @ViewChild('acquisitionDate', { static: false }) acquisitionDate: ElementRef;

  @ViewChild('location', { static: false }) location: ElementRef;

  private financialAssetTypeEnum = FinancialAssetTypeEnum;

  public profilePictureUrl = signal<SafeUrl | null>(null);

  private infoUnitsToDelete = signal<InformationUnit[]>([]);

  public financialAssetsForm: FormGroup;

  public finanicialAssetsFormCopy: FormGroup;

  public editAssetMode = signal<boolean>(false);

  public createAssetMode = signal<boolean>(false);

  public sidebarStep = signal<number>(0);

  public selectedAssetType = signal<FinancialAssetTypeObject | null>(null);

  public assetTypeCategory = signal<string | null>(null);

  public selectedAsset = input<FinancialAsset | null>(null);

  public queuedAsset = input<FinancialAsset | null>(null);

  public profilePictureDeleted = signal<boolean>(false);

  public profilePictureChanged = signal<boolean>(false);

  public formState = computed(() => {
    if (this.queuedAsset()) {
      if (this.financialAssetsForm.dirty) {
        this.canSetToActive.emit(false);
      } else {
        this.canSetToActive.emit(true);
      }
    }
  });

  public canSetToActive = output<boolean>();

  public assetInfoUnits = signal<InformationUnit[]>([]);

  public previousAsset = signal<FinancialAsset | null>(null);

  public abortedCancelEditStep = signal<boolean>(false);

  public focusField = input<string | null>(null);

  public displayedExistingInfoUnits = computed(() => {
    return this.assetInfoUnits().filter(
      (infoUnit) => !this.infoUnitsToDelete().some((toDelete) => toDelete.id === infoUnit.id),
    );
  });

  public computedViewMode = computed(
    () => !this.editAssetMode() && !this.createAssetMode() && this.selectedAsset() !== null,
  );

  public computedAssetType = computed(() => {
    const selectedAsset = this.selectedAsset();
    const previousAsset = this.previousAsset();
    const selectedAssetType = this.selectedAssetType();

    if (selectedAssetType && !selectedAsset) {
      return selectedAssetType;
    }

    if (selectedAsset) {
      const assetType = this.financialAssetTypeEnum[selectedAsset.type];
      if (previousAsset && selectedAsset.id !== previousAsset.id && this.financialAssetsForm.touched) {
        return this.financialAssetTypes.find(
          (asset) => asset.type === this.financialAssetTypeEnum[previousAsset.type],
        );
      }
      return this.financialAssetTypes.find((asset) => asset.type === assetType);
    }

    return null;
  });

  public computedRefObjectId = computed(() => {
    if (this.selectedAsset() && !this.financialAssetsForm.get('id').dirty) {
      return this.selectedAsset().unitId;
    }
    return this.financialAssetsForm.get('id').value;
  });

  public clearSelectAsset = output<void>();

  public selectPreviousAsset = output<FinancialAsset>();

  public savedAsset = output<{
    asset: StandardFinancialAssetOutput;
    updateFinancialAssetsWithAttachments: boolean;
  }>();

  public archivedAsset = output<StandardFinancialAssetOutput>();

  public financialAssetTypes: Array<FinancialAssetTypeObject> = [];

  public financialAssetTypePairs: Array<[FinancialAssetTypeObject, FinancialAssetTypeObject | null]> = [];

  private profilePictureName: string;

  public profilePicture: File | Blob;

  public deletedProfilePicture = signal<boolean>(false);

  public dialogRef: MatDialogRef<FinancialAssetsImageCropperComponent>;

  public submitting = false;

  public uploading = signal<boolean>(false);

  public documentsToUpload: File[] = []; // you need to handle clear cases for this array(after save and stuff)

  constructor(
    private readonly financialAssetsFacadeService: FinancialAssetsFacadeService,
    private financialAssetQuery: FinancialAssetsGraphqlService,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private infoUnitApiService: InformationUnitsApiService,
    private financialAssetsApiService: FinancialAssetsApiService,
    private confirmDialogService: ConfirmDialogService,
    private translateService: TranslateService,
    private generalApiService: GeneralApiService,
    private fb: FormBuilder,
    private iso8601DatePipe: Iso8601DatePipe,
    private uploadService: UploadService,
    private dialog: MatDialog,
    private sanitizer: DomSanitizer,
    private languageService: LanguageService,
    private notificationService: NotificationService,
    private injector: Injector,
  ) {}

  ngOnInit(): void {
    this.financialAssetTypes = this.financialAssetsFacadeService.getFinancialAssetTypes();
    this.formSetup();
    this.getFinancialAssetTypePairs();
    this.handleSelectedAssetEffect();
    this.handleQueuedAssetEffect();
  }

  public handleQueuedAssetEffect(): void {
    effect(
      () => {
        const queuedAsset = this.queuedAsset();
        console.log('queuedAsset on effect', queuedAsset);
        if (queuedAsset !== null && this.financialAssetsForm.dirty) {
          this.onCancelEditStepOnAssetChange();
        } else if (queuedAsset !== null) {
          this.canSetToActive.emit(true);
        }
      },
      { allowSignalWrites: true, injector: this.injector },
    );
  }

  public handleSelectedAssetEffect(): void {
    effect(
      () => {
        const selectedAsset = this.selectedAsset();
        console.log('selectedAsset on effect', selectedAsset);
        if (selectedAsset !== null && !this.createAssetMode()) {
          this.handleSelectedAsset(selectedAsset);
        } else if (
          selectedAsset !== null &&
          this.createAssetMode() &&
          untracked(() => this.sidebarStep()) === 2
        ) {
          this.loadAttachments(selectedAsset);
        } else if (
          this.createAssetMode() &&
          selectedAsset !== null &&
          untracked(() => this.sidebarStep()) === 1
        ) {
          this.onCancelAssetCreate();
        }
      },
      { allowSignalWrites: true, injector: this.injector },
    );
  }

  private loadAttachments(selectedAsset: FinancialAsset): void {
    this.loadInfoUnits(selectedAsset.id);
  }

  private handleSelectedAsset(selectedAsset: FinancialAsset): void {
    this.setupFormWithSelectedAsset();
    this.loadAttachments(selectedAsset);
    if (this.focusField()) {
      setTimeout(() => {
        this.focusInputField(this.focusField());
      }, 0);
    }
  }

  private shouldCancelEditStep(selectedAsset: FinancialAsset): boolean {
    return (
      this.editAssetMode() &&
      this.sidebarStep() === 1 &&
      selectedAsset.id !== this.previousAsset()?.id &&
      this.financialAssetsForm.dirty
    );
  }

  private loadInfoUnits(assetId: string): void {
    this.infoUnitFacadeService
      .loadApiInfoUnits()
      .pipe(
        map((resp) =>
          resp.informationUnits.filter((infoUnit) => infoUnit.financialAssetId === parseInt(assetId, 10)),
        ),
        untilDestroyed(this),
      )
      .subscribe((infoUnits) => {
        this.assetInfoUnits.set(infoUnits);
      });
  }

  public focusInputField(focusField: string): void {
    this.toggleEditStep();
    setTimeout(() => {
      const acquisitionDateInput = document.getElementById('acquisitionDateInput');
      const locationInput = document.getElementById('locationInput');
      switch (focusField) {
        case 'acquisitionDate':
          if (acquisitionDateInput) {
            acquisitionDateInput.focus();
          } else {
            console.error('Element with ID acquisitionDate not found');
          }
          break;
        case 'acquisitionLocation':
          if (locationInput) {
            locationInput.focus();
          }
          break;
        default:
          break;
      }
    }, 0); // Delay to ensure the element is available
  }

  public toggleCreateAssetFlow(): void {
    if (this.editAssetMode() && this.sidebarStep() === 1 && this.financialAssetsForm.touched) {
      this.onCancelAssetEntry();
    } else if (this.createAssetMode() && this.sidebarStep() === 0) {
      this.createAssetMode.set(false);
    } else if (this.computedViewMode()) {
      this.clearSelectAsset.emit();
      this.onToggleCreateAssetFlow();
    } else {
      this.onClose();
      this.createAssetMode.update((flow) => !flow);
    }
  }

  public selectAssetType(type: FinancialAssetTypeEnum): void {
    const selectedAssetObject = this.financialAssetTypes.find((asset) => asset.type === type);
    this.selectedAssetType.set(selectedAssetObject);
    this.selectedAssetType.set(selectedAssetObject);
    if (
      type === FinancialAssetTypeEnum.LOAN ||
      type === FinancialAssetTypeEnum.BANK_ACCOUNT ||
      type === FinancialAssetTypeEnum.INVESTMENT_ACCOUNT
    ) {
      this.assetTypeCategory.set('institutional');
    } else {
      this.assetTypeCategory.set('standard');
    }
    this.financialAssetsForm.get('type').setValue(type);
    this.financialAssetsForm.get('type').markAsDirty();
  }

  public selectAssetTypeComputed(type: FinancialAssetTypeEnum): void {
    const selectedAssetObject = this.financialAssetTypes.find((asset) => asset.type === type);
    this.selectedAssetType.set(selectedAssetObject);
    if (
      type === FinancialAssetTypeEnum.LOAN ||
      type === FinancialAssetTypeEnum.BANK_ACCOUNT ||
      type === FinancialAssetTypeEnum.INVESTMENT_ACCOUNT
    ) {
      this.assetTypeCategory.set('institutional');
    } else {
      this.assetTypeCategory.set('standard');
    }
  }

  public incrementStep(): void {
    this.sidebarStep.update((step) => step + 1);
  }

  public decrementStep(): void {
    this.sidebarStep.update((step) => step - 1);
  }

  public toggleEditStep(): void {
    this.sidebarStep.set(1);
    this.editAssetMode.set(true);
    this.setupFormWithSelectedAsset();
    // computedRefObjectId
    setTimeout(() => {
      this.financialAssetsForm.controls.id.markAsPristine();
      this.financialAssetsForm.controls.id.markAsUntouched();
    }, 500);
  }

  onCancelAssetCreate(): void {
    const dialogRef = this.dialog.open(CancelAssetUpdateDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
    });

    dialogRef.componentInstance.cancelAssetUpdateClick
      .pipe(untilDestroyed(this))
      .subscribe(({ discardChanges }) => {
        if (discardChanges) {
          this.createAssetMode.set(false);
          this.onClose();
        } else {
          this.clearSelectAsset.emit();
        }
      });
  }

  onCancelAssetEntry(): void {
    const dialogRef = this.dialog.open(CancelAssetUpdateDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
    });

    dialogRef.componentInstance.cancelAssetUpdateClick
      .pipe(untilDestroyed(this))
      .subscribe(({ discardChanges }) => {
        if (discardChanges) {
          this.clearFiles();
          this.editAssetMode.set(false);
          this.createAssetMode.set(true);
          this.onClose();
        } else {
          this.createAssetMode.set(false);
        }
      });
  }

  onCancelEditStep(): void {
    const dialogRef = this.dialog.open(CancelAssetUpdateDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
    });

    dialogRef.componentInstance.cancelAssetUpdateClick
      .pipe(untilDestroyed(this))
      .subscribe(({ discardChanges }) => {
        if (discardChanges) {
          this.editAssetMode.set(false);
          this.sidebarStep.set(2);
          this.infoUnitsToDelete.set([]);
        }
      });
  }

  onCancelEditStepOnAssetChange(): void {
    const dialogRef = this.dialog.open(CancelAssetUpdateDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
    });

    dialogRef.componentInstance.cancelAssetUpdateClick
      .pipe(untilDestroyed(this))
      .subscribe(({ discardChanges }) => {
        if (discardChanges) {
          this.resetSidebar('edit-mode');
          this.abortedCancelEditStep.set(true);
          this.canSetToActive.emit(true);
        }
      });
  }

  private resetSidebar(mode: 'edit-mode' | 'create-mode'): void {
    if (mode === 'edit-mode') {
      this.profilePicture = null;
      this.editAssetMode.set(true);
      this.sidebarStep.set(1);
      this.selectedAssetType.set(null);
      this.infoUnitsToDelete.set([]);
    } else {
      this.createAssetMode.set(false);
    }
  }

  public cancelEditStep(): void {
    if (this.createAssetMode()) {
      this.onCancelAssetCreate();
    } else if (this.editAssetMode() && this.financialAssetsForm.dirty) {
      this.onCancelEditStep();
    } else {
      this.infoUnitsToDelete.set([]);
      this.editAssetMode.set(false);
      this.sidebarStep.set(2);
      this.selectedAssetType.set(null);
    }
  }

  public onSelectRefObject(refObjectId: number): void {
    this.financialAssetsForm.get('id').setValue(refObjectId);
    this.financialAssetsForm.get('id').markAsDirty();
  }

  public onSelectRefObjectProgramatically(refObjectId: number): void {
    this.financialAssetsForm.get('id').setValue(refObjectId);
  }

  public onSelectProfile(files: File[], event): void {
    const originFile = files[0];
    this.financialAssetsForm.markAsDirty();
    this.profilePictureChanged.set(true);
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

  public onDateChange(event: MatDatepickerInputEvent<Date>) {
    const acquisitionDateControl = this.financialAssetsForm.get('acquisitionDate');
    const selectedDate = event.value;
    acquisitionDateControl?.setValue(this.iso8601DatePipe.transform(selectedDate));
  }

  public uploadEachDocument(uploadFilesObs): void {
    const countOverSizeFiles = this.countOverSizedFiles();
    uploadFilesObs.forEach((fileState, index) => {
      fileState.pipe(untilDestroyed(this)).subscribe((file) => {
        if (index === uploadFilesObs.length + countOverSizeFiles - 1) {
          this.notificationService.open('financialAssets.createdSuccess2');
          this.financialAssetsFacadeService.fetchFinancialAssets(null, false, false);
        }
      });
    });
  }

  public clearFiles(): void {
    this.documentsToUpload = [];
    this.clearProfilePicture();
    this.assetInfoUnits.set([]);
  }

  public clearProfilePicture(): void {
    this.profilePicture = undefined;
  }

  public onSave(): void {
    if (this.documentsToUpload.length > this.countOverSizedFiles()) {
      this.uploading.set(true);
    }
    if (this.infoUnitsToDelete().length > 0) {
      this.deleteDocuments().subscribe(() => {
        this.infoUnitsToDelete.set([]);
        if (this.selectedAsset() && this.editAssetMode()) {
          this.saveEditedAsset();
        }
      });
    } else if (this.selectedAsset() && this.editAssetMode()) {
      this.saveEditedAsset();
    } else {
      this.createNewAsset();
    }
  }

  private saveEditedAsset(): void {
    if (this.financialAssetsForm.dirty) {
      this.financialAssetQuery
        .updateStandardFinancialAsset(this.transformEditedAssetToFinancialAssetUpdateInput())
        .subscribe({
          next: (res) => this.handleSaveSuccess(res.data.updateFinancialAsset),
          error: (err) => console.error('Error in updateStandardFinancialAsset:', err),
        });
    } else {
      this.handleSaveSuccess(this.selectedAsset());
    }
  }

  private handleSaveSuccess(asset: FinancialAsset): void {
    let uploadFilesObs: Observable<UploadFileData>[] = [];
    if (this.documentsToUpload.length > 0) {
      uploadFilesObs = this.uploadService.uploadFiles({
        files: this.documentsToUpload.filter((file) => !this.isFileSizeOver(file.size, 50)),
        infoUnitCreateDTO: {
          financialAssetId: Number(asset?.id),
          attachToFinancialAsset: true,
          refObjectId: Number(asset.unitId),
          category: Categories.IMPORTANT_DOCUMENT,
        },
      });
    }
    if (this.profilePicture) {
      this.uploadProfilePicture(asset, uploadFilesObs);
    } else if (uploadFilesObs.length > 0) {
      this.uploadDocuments(uploadFilesObs, asset);
    } else if (this.profilePictureDeleted()) {
      this.deleteProfilePicture(asset, uploadFilesObs);
    } else {
      this.emitSavedAsset(asset, false);
    }
  }

  private deleteProfilePicture(
    asset: StandardFinancialAssetOutput,
    uploadFilesObs: Observable<UploadFileData>[],
  ): void {
    this.financialAssetsApiService.deleteFinancialAssetImage(Number(asset?.id)).subscribe({
      next: () => this.handleProfilePictureUploadSuccess(uploadFilesObs, asset),
      error: (err) => console.error('Error in deleteFinancialAssetImage:', err),
    });
  }

  private uploadProfilePicture(
    asset: StandardFinancialAssetOutput,
    uploadFilesObs: Observable<UploadFileData>[],
  ): void {
    this.financialAssetsApiService
      .uploadProfilePicture(this.profilePicture, Number(asset?.id), this.profilePictureName)
      .subscribe({
        next: () => this.handleProfilePictureUploadSuccess(uploadFilesObs, asset),
        error: (err) => console.error('Error in uploadProfilePicture:', err),
      });
  }

  private handleProfilePictureUploadSuccess(
    uploadFilesObs: Observable<UploadFileData>[],
    asset: StandardFinancialAssetOutput,
  ): void {
    this.profilePictureUrl.set(null);
    if (uploadFilesObs.length > 0) {
      forkJoin(uploadFilesObs).subscribe({
        next: () => this.emitSavedAsset(asset, true),
        error: (err) => console.error('Error in forkJoin uploadFilesObs:', err),
      });
    } else {
      this.emitSavedAsset(asset, true);
    }
  }

  private uploadDocuments(
    uploadFilesObs: Observable<UploadFileData>[],
    asset: StandardFinancialAssetOutput,
  ): void {
    forkJoin(uploadFilesObs).subscribe({
      next: () => this.emitSavedAsset(asset, true),
      error: (err) => console.error('Error in forkJoin uploadFilesObs:', err),
    });
  }

  private emitSavedAsset(
    asset: StandardFinancialAssetOutput,
    updateFinancialAssetsWithAttachments: boolean,
  ): void {
    this.financialAssetsForm.markAsPristine();
    this.profilePictureChanged.set(false);
    this.notificationService.open('financialAssets.createdSuccess1');
    this.savedAsset.emit({
      asset: { id: asset.id } as StandardFinancialAssetOutput,
      updateFinancialAssetsWithAttachments,
    });
    this.incrementStep();
    this.clearFiles();
    this.uploading.set(false);
  }

  public directUploadDocuments(): Observable<UploadFileData>[] {
    return this.uploadService.uploadFiles({
      files: this.documentsToUpload,
      infoUnitCreateDTO: {
        financialAssetId: parseInt(this.selectedAsset().id, 10),
        attachToFinancialAsset: true,
        refObjectId: parseInt(this.selectedAsset().unitId, 10),
      },
    });
  }

  public removeLocalDocument(documentName: string): void {
    this.documentsToUpload = this.documentsToUpload?.filter((document) => document.name !== documentName);
  }

  public removeInfoUnit(infoUnit: InformationUnit): void {
    this.financialAssetsForm.markAsDirty();
    this.infoUnitsToDelete.update((infoUnits) => [...infoUnits, infoUnit]);
  }

  public deleteDocuments(): Observable<void> {
    return from(this.infoUnitsToDelete()).pipe(
      concatMap((infoUnit) =>
        this.infoUnitApiService.deleteInfoUnit(infoUnit.id).pipe(
          map(() => {
            this.assetInfoUnits.update((assetInfoUnits) =>
              assetInfoUnits.filter((unit) => unit.id !== infoUnit.id),
            );
          }),
        ),
      ),
    );
  }

  public onSelectFiles(files: File[], fromViewMode: boolean = false): void {
    if (files?.length) {
      this.financialAssetsForm.markAsDirty();
      this.financialAssetsForm.markAsTouched();
      // this.filesChanged = true;
      this.documentsToUpload = [...this.documentsToUpload, ...files];
    }

    if (fromViewMode) {
      let uploadFilesObs: Observable<UploadFileData>[] = [];
      if (this.documentsToUpload.length > 0) {
        this.uploading.set(true);
        uploadFilesObs = this.uploadService.uploadFiles({
          files: this.documentsToUpload.filter((file) => !this.isFileSizeOver(file.size, 50)),
          infoUnitCreateDTO: {
            financialAssetId: Number(this.selectedAsset().id),
            attachToFinancialAsset: true,
            refObjectId: Number(this.selectedAsset().unitId),
            category: Categories.IMPORTANT_DOCUMENT,
          },
        });

        forkJoin(uploadFilesObs).subscribe({
          next: () => {
            this.notificationService.open('financialAssets.createdSuccess1');
            this.savedAsset.emit({
              asset: { id: this.selectedAsset().id } as StandardFinancialAssetOutput,
              updateFinancialAssetsWithAttachments: true,
            });
            this.uploading.set(false);
            this.clearFiles();
          },
          error: (err) => {
            console.error('Error in forkJoin uploadFilesObs:', err);
          },
        });
      }
    }
  }

  public createNewAsset(): void {
    if (this.assetTypeCategory() === 'standard') {
      this.financialAssetQuery
        .createStandardFinancialAsset(
          this.transformFormToStandardFinancialAsset(),
          this.selectedAssetType().type,
        )
        .subscribe({
          next: (res) => this.handleCreateSuccess(res),
          error: (err) => console.error('Error in createStandardFinancialAsset:', err),
        });
    } else {
      console.log('create institutional');
      this.financialAssetQuery
        .createInstitutionalFinancialAsset(
          this.transformFormToInstitutionalFinancialAsset(),
          this.selectedAssetType().type,
        )
        .subscribe({
          next: (res) => this.handleCreateSuccess(res),
          error: (err) => console.error('Error in createInstitutionalFinancialAsset:', err),
        });
    }
  }

  private handleCreateSuccess(
    res: MutationResult<FinancialAssetCreateResponse<FinancialAssetTypeEnum>>,
  ): void {
    let savedAsset: FinancialAsset;

    switch (this.selectedAssetType().type) {
      case FinancialAssetTypeEnum.VEHICLE:
        savedAsset = res.data.createFinancialAssetVehicle;
        break;
      case FinancialAssetTypeEnum.YACHT:
        savedAsset = res.data.createFinancialAssetYacht;
        break;
      case FinancialAssetTypeEnum.JEWELRY:
        savedAsset = res.data.createFinancialAssetJewelry;
        break;
      case FinancialAssetTypeEnum.PRECIOUS_METAL:
        savedAsset = res.data.createFinancialAssetPreciousMetal;
        break;
      case FinancialAssetTypeEnum.ARTWORK:
        savedAsset = res.data.createFinancialAssetArtwork;
        break;
      case FinancialAssetTypeEnum.REAL_ESTATE:
        savedAsset = res.data.createFinancialAssetRealEstate;
        break;
      case FinancialAssetTypeEnum.OTHER:
        savedAsset = res.data.createFinancialAssetOther;
        break;
      case FinancialAssetTypeEnum.LOAN:
        savedAsset = res.data.createFinancialAssetLoan;
        break;
      case FinancialAssetTypeEnum.BANK_ACCOUNT:
        savedAsset = res.data.createFinancialAssetBankAccount;
        break;
      case FinancialAssetTypeEnum.INVESTMENT_ACCOUNT:
        savedAsset = res.data.createFinancialAssetInvestmentAccount;
        break;
      default:
        throw new Error('Invalid asset type');
    }

    this.handleSaveSuccess(savedAsset);
  }

  public onClose(): void {
    console.log('onClose', this.selectedAsset());
    this.clearFiles();
    this.clearSelectAsset.emit();
    this.editAssetMode.set(false);
    this.createAssetMode.set(false);
    this.selectedAssetType.set(null);
    this.sidebarStep.set(0);
    this.financialAssetsForm.reset();
  }

  public onToggleCreateAssetFlow(): void {
    this.clearFiles();
    this.editAssetMode.set(false);
    this.selectedAssetType.set(null);
    this.previousAsset.set(null);
    this.sidebarStep.set(0);
    this.financialAssetsForm.reset();
    this.createAssetMode.set(true);
  }

  public onArchiveAsset(): void {
    this.financialAssetQuery
      .archiveFinancialAsset({ id: this.selectedAsset().id.toString() })
      .subscribe((res) => {
        this.archivedAsset.emit(res.data.archiveFinancialAsset);
        this.onClose();
      });
  }

  public createAssetStartEntry(): void {
    this.formSetup();
    this.incrementStep();
  }

  public logForm(): void {
    console.log('financialAssetsForm', this.financialAssetsForm);
  }

  public formSetup(): void {
    if (this.selectedAsset() !== null) {
      this.assetTypeCategory.set(
        this.selectedAsset().type === FinancialAssetTypeEnum.LOAN ||
          this.selectedAsset().type === FinancialAssetTypeEnum.BANK_ACCOUNT ||
          this.selectedAsset().type === FinancialAssetTypeEnum.INVESTMENT_ACCOUNT
          ? 'institutional'
          : 'standard',
      );
    }

    if (this.assetTypeCategory() === 'standard') {
      this.financialAssetsForm = this.fb.group({
        id: new FormControl(null, Validators.required),
        type: new FormControl(null, Validators.required),
        name: new FormControl('', Validators.required),
        acquisitionDate: new FormControl(null),
        location: new FormControl(null),
        marketValue: new FormControl(null),
        acquisitionValue: new FormControl(null, Validators.required),
        notes: new FormControl(null),
      });
    } else if (this.assetTypeCategory() === 'institutional') {
      this.financialAssetsForm = this.fb.group({
        id: new FormControl(null, Validators.required),
        type: new FormControl(null, Validators.required),
        name: new FormControl('', Validators.required),
        notes: new FormControl(''),
        marketValue: new FormControl(null, Validators.required),
        provider: new FormControl(''),
      });
    } else {
      this.financialAssetsForm = this.fb.group({
        id: new FormControl(null, Validators.required),
        type: new FormControl(null, Validators.required),
        name: new FormControl('', Validators.required),
        acquisitionDate: new FormControl(null),
        location: new FormControl(null),
        marketValue: new FormControl(null),
        acquisitionValue: new FormControl(null),
        notes: new FormControl(null),
        provider: new FormControl(''),
      });
    }

    if (this.assetTypeCategory() && this.selectedAssetType()) {
      this.financialAssetsForm.get('type').setValue(this.selectedAssetType().type);
    }

    this.financialAssetsForm.valueChanges.pipe(untilDestroyed(this)).subscribe(() => {
      if (this.financialAssetsForm.dirty) {
        this.canSetToActive.emit(false);
      } else {
        this.canSetToActive.emit(true);
      }
    });
  }

  public transformFormToStandardFinancialAsset(): StandardFinancialAsset {
    return {
      unitId: this.financialAssetsForm.value.id.toString(),
      name: this.financialAssetsForm.value.name,
      marketValue: this.financialAssetsForm.value.marketValue
        ? this.languageService.transformNumberBasedOnLang(this.financialAssetsForm.value.marketValue)
        : null,
      acquisitionValue: this.languageService.transformNumberBasedOnLang(
        this.financialAssetsForm.value.acquisitionValue,
      ),
      acquisitionDate: this.financialAssetsForm.value.acquisitionDate,
      location: this.financialAssetsForm.value.location,
      notes: this.financialAssetsForm.value.notes,
    };
  }

  public transformFormToInstitutionalFinancialAsset(): InstitutionalFinancialAsset {
    return {
      unitId: this.financialAssetsForm.value.id.toString(),
      name: this.financialAssetsForm.value.name,
      marketValue: this.financialAssetsForm.value.marketValue
        ? this.languageService.transformNumberBasedOnLang(this.financialAssetsForm.value.marketValue)
        : null,
      notes: this.financialAssetsForm.value.notes,
      provider: this.financialAssetsForm.value.provider,
    };
  }

  public transformEditedAssetToFinancialAssetUpdateInput(): FinancialAssetUpdateInput {
    return {
      id: this.selectedAsset().id.toString(),
      unitId: this.financialAssetsForm.value.id.toString(),
      name: this.financialAssetsForm.value.name,
      marketValue: Number(this.financialAssetsForm.value.marketValue),
      acquisitionValue: Number(this.financialAssetsForm.value.acquisitionValue),
      acquisitionDate: this.financialAssetsForm.value.acquisitionDate,
      location: this.financialAssetsForm.value.location,
      notes: this.financialAssetsForm.value.notes,
    };
  }

  private setupFormWithSelectedAsset(): void {
    if (
      this.abortedCancelEditStep() &&
      this.financialAssetsForm.get('id').value !== this.selectedAsset().unitId
    ) {
      console.log('abortedCancelEditStep', this.abortedCancelEditStep());
      const unitId = this.financialAssetsForm.get('id').value;
      this.formSetup();
      if (this.finanicialAssetsFormCopy) {
        this.financialAssetsForm.setValue(this.finanicialAssetsFormCopy.value);
        this.finanicialAssetsFormCopy = null;
      } else {
        this.financialAssetsForm.patchValue(this.selectedAsset());
      }
      this.selectedAssetType.set(
        this.financialAssetTypes.find((type) => type.type === this.selectedAsset().type),
      );
      this.financialAssetsForm.get('id').setValue(unitId);
      this.financialAssetsForm.get('id').markAsDirty();
      console.log("this.financialAssetsForm.get('id').value", this.financialAssetsForm.get('id').value);
      console.log('computedRefObjectId', this.computedRefObjectId());
    } else {
      this.formSetup();
      this.financialAssetsForm.patchValue(this.selectedAsset());
      this.selectedAssetType.set(
        this.financialAssetTypes.find((type) => type.type === this.selectedAsset().type),
      );
      this.financialAssetsForm.get('type').setValue(this.selectedAsset().type);
      console.log('Inside setupFormWithSelectedAsset form dirty', this.financialAssetsForm.dirty);
      this.financialAssetsForm.markAsPristine();
      this.financialAssetsForm.markAsUntouched();
    }
  }

  public getFinancialAssetTypePairs(): void {
    this.financialAssetTypePairs = [];
    for (let i = 0; i < this.financialAssetTypes.length; i += 2) {
      const firstType = this.financialAssetTypes[i];
      const secondType = this.financialAssetTypes[i + 1] || null;
      this.financialAssetTypePairs.push([firstType, secondType]);
    }
  }

  public isFileSizeOver(fileSize: number, overSizeInMB: number): boolean {
    const fileSizeInMB = fileSize / 1024 ** 2;
    return fileSizeInMB > overSizeInMB;
  }

  public countOverSizedFiles(): number {
    return this.documentsToUpload.filter((file) => this.isFileSizeOver(file.size, 50)).length;
  }

  private cropCompressedImage(compressedFile: File, event) {
    const reader = new FileReader();
    reader.readAsDataURL(compressedFile);
    reader.onload = (_event) => {
      this.openCropperDialog(event, reader.result);
    };
  }

  private openCropperDialog(
    globalEvent: GlobalEventHandlers = undefined,
    imageUrl: string | ArrayBuffer = undefined,
  ) {
    this.dialogRef = this.dialog.open(FinancialAssetsImageCropperComponent, {
      width: '500px',
      maxWidth: '500px',
      data: {
        profilePictureUrl: imageUrl,
        selectedAsset: this.selectedAsset(),
        imageChangedEvent: globalEvent,
      },
    });
    this.dialogRef.componentInstance.crop.pipe(untilDestroyed(this)).subscribe(({ event }) => {
      this.profilePictureUrl.set(this.sanitizer.bypassSecurityTrustUrl(event.objectUrl));
      this.profilePicture = event.blob;
      this.dialogRef.close();
    });
  }

  deleteImage() {
    if (this.profilePicture && !this.selectedAsset()?.id) {
      this.clearProfilePicture();
    }
    if (this.selectedAsset()?.id) {
      this.confirmDialogService
        .open(
          this.translateService.instant('financialAssets.confirmDeletePicture'),
          this.translateService.instant('views.dialogues.confirmButtonLabel'),
          this.translateService.instant('views.dialogues.cancelButtonLabel'),
          'dialog-danger',
        )
        .subscribe((confirmed) => {
          if (confirmed) {
            this.profilePictureDeleted.set(true);
            this.clearProfilePicture();
            this.financialAssetsFacadeService.deleteProfilePicture(Number(this.selectedAsset().id));
            this.financialAssetsForm.markAsDirty();
          }
        });
    }
  }
}
