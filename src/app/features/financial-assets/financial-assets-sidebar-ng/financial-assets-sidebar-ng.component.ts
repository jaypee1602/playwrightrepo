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
  FinancialAssetGQL,
  FinancialAssetUpdateInput,
  StandardFinancialAsset,
  StandardFinancialAssetOutput,
} from '@app/shared/grapql/graphql-types/financial-assets.graphql-type';
import { FinancialAssetsGQLService } from '@app/shared/services/graphql/financial-assets.graphql.service';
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

  public profilePictureUrl = signal<SafeUrl | null>(null);

  private financialAssetTypeEnum = FinancialAssetTypeEnum;

  private infoUnitsToDelete = signal<InformationUnit[]>([]);

  public financialAssetsForm: FormGroup;

  public editAssetMode = signal<boolean>(false);

  public createAssetFlow = signal<boolean>(false);

  public sidebarStep = signal<number>(0);

  public selectedAssetType = signal<FinancialAssetTypeObject | null>(null);

  public selectedAsset = input<FinancialAssetGQL | null>(null);

  public assetInfoUnits = signal<InformationUnit[]>([]);

  public previousAsset = signal<FinancialAssetGQL | null>(null);

  public displayedExistingInfoUnits = computed(() => {
    return this.assetInfoUnits().filter(
      (infoUnit) => !this.infoUnitsToDelete().some((toDelete) => toDelete.id === infoUnit.id),
    );
  });

  public computedViewMode = computed(
    () => !this.editAssetMode() && !this.createAssetFlow() && this.selectedAsset() !== null,
  );

  public computedAssetType = computed(() => {
    const selectedAsset = this.selectedAsset();
    const previousAsset = this.previousAsset();
    const selectedAssetType = this.selectedAssetType();

    if (selectedAssetType && !selectedAsset) {
      console.log('0');
      return selectedAssetType;
    }

    if (selectedAsset) {
      const assetType = this.financialAssetTypeEnum[selectedAsset.type];
      if (previousAsset && selectedAsset.id !== previousAsset.id && this.financialAssetsForm.touched) {
        console.log('1');
        return this.financialAssetTypes.find(
          (asset) => asset.type === this.financialAssetTypeEnum[previousAsset.type],
        );
      }
      console.log(selectedAsset.id === previousAsset?.id ? '2' : '3');
      return this.financialAssetTypes.find((asset) => asset.type === assetType);
    }

    return null;
  });

  public computedRefObjectId = computed(() => {
    console.log('Id being computed');
    if (this.selectedAsset()) {
      console.log('selectedAsset computed id', this.selectedAsset().unitId);
      return this.selectedAsset().unitId;
    }
    return this.financialAssetsForm.get('id').value;
  });

  public clearSelectAsset = output<void>();

  public selectPreviousAsset = output<FinancialAssetGQL>();

  public savedAsset = output<{
    asset: StandardFinancialAssetOutput;
    updateFinancialAssetsWithAttachments: boolean;
  }>();

  public archivedAsset = output<StandardFinancialAssetOutput>();

  public financialAssetTypes: Array<FinancialAssetTypeObject> = [];

  public financialAssetTypePairs: Array<[FinancialAssetTypeObject, FinancialAssetTypeObject | null]> = [];

  private profilePictureName: string;

  public profilePicture: File | Blob;

  public dialogRef: MatDialogRef<FinancialAssetsImageCropperComponent>;

  public submitting = false;

  public uploading = signal<boolean>(false);

  public documentsToUpload: File[] = []; // you need to handle clear cases for this array(after save and stuff)

  public updateAssetAttachments(): void {
    effect(
      () => {
        const selectedAsset = this.selectedAsset();
        console.log('++ selectedAsset ++', selectedAsset);
        console.log('++ computedRefObjectId ++', this.computedRefObjectId());
        if (selectedAsset !== null && !this.createAssetFlow()) {
          if (
            this.editAssetMode() &&
            this.sidebarStep() === 1 &&
            selectedAsset.id !== this.previousAsset()?.id
          ) {
            if (this.financialAssetsForm.dirty) {
              console.group('Cancel from Effect');
              console.log('selectedAsset ID', selectedAsset.id);
              console.log('previousAsset ID', this.previousAsset()?.id);
              console.groupEnd();
              this.onCancelEditStep(true);
            } else {
              this.previousAsset.set(selectedAsset);
              this.setupFormWithSelectedAsset();
            }
          }
          if (
            !(
              this.editAssetMode() &&
              this.sidebarStep() === 1 &&
              this.financialAssetsForm.touched &&
              this.previousAsset() &&
              this.previousAsset().id !== selectedAsset.id
            )
          ) {
            this.loadInfoUnits(selectedAsset.id);
            if (selectedAsset.imageId !== 'null' && selectedAsset.imageId !== null) {
              const filePreview = this.generalApiService.getFilePreviewUrl(selectedAsset.imageId);
              filePreview.subscribe((file) => {
                untracked(() => this.profilePictureUrl.set(file.fileURL));
              });
            } else {
              this.profilePictureUrl.set(null);
            }
          }
        } else if (
          untracked(() => this.createAssetFlow()) &&
          selectedAsset !== null &&
          untracked(() => this.sidebarStep()) === 1
        ) {
          this.onCancelAssetCreate();
        } else {
          this.createAssetFlow.set(false);
          this.editAssetMode.set(false);
          this.assetInfoUnits.set([]);
        }
      },
      { allowSignalWrites: true, injector: this.injector },
    );
  }

  constructor(
    private readonly financialAssetsFacadeService: FinancialAssetsFacadeService,
    private financialAssetQuery: FinancialAssetsGQLService,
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
    this.getFinancialAssetTypePairs();
    this.formSetup();
    this.updateAssetAttachments();

    this.financialAssetsForm.statusChanges.subscribe((status) => {
      console.log('Form status changed:', status);
      console.log('Form dirty status:', this.financialAssetsForm.dirty);
    });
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
        console.log('++ infoUnits ++', infoUnits);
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
      this.onCancelAssetEdit();
    } else if (this.createAssetFlow() && this.sidebarStep() === 0) {
      this.createAssetFlow.set(false);
    } else if (this.computedViewMode()) {
      this.clearSelectAsset.emit();
      this.onClose();
      this.createAssetFlow.update((flow) => !flow);
    } else {
      this.onClose();
      this.createAssetFlow.update((flow) => !flow);
    }
  }

  public selectAssetType(type: FinancialAssetTypeEnum): void {
    const selectedAssetObject = this.financialAssetTypes.find((asset) => asset.type === type);
    this.selectedAssetType.set(selectedAssetObject);
    this.financialAssetsForm.get('type').setValue(type);
    this.financialAssetsForm.get('type').markAsDirty();
  }

  public selectAssetTypeComputed(type: FinancialAssetTypeEnum): void {
    const selectedAssetObject = this.financialAssetTypes.find((asset) => asset.type === type);
    this.selectedAssetType.set(selectedAssetObject);
  }

  public incrementStep(): void {
    this.sidebarStep.update((step) => step + 1);
  }

  public decrementStep(): void {
    this.sidebarStep.update((step) => step - 1);
  }

  public toggleEditStep(): void {
    this.previousAsset.set(this.selectedAsset());
    console.log('previousAsset', this.previousAsset());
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
        console.log('Discard Changes', discardChanges);
        if (discardChanges) {
          this.createAssetFlow.set(false);
          this.onClose();
        } else {
          this.clearSelectAsset.emit();
        }
      });
  }

  onCancelAssetEdit(): void {
    const dialogRef = this.dialog.open(CancelAssetUpdateDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
    });

    dialogRef.componentInstance.cancelAssetUpdateClick
      .pipe(untilDestroyed(this))
      .subscribe(({ discardChanges }) => {
        console.log('Discard Changes', discardChanges);
        if (discardChanges) {
          this.editAssetMode.set(false);
          this.createAssetFlow.set(true);
          this.onClose();
        } else {
          this.createAssetFlow.set(false);
        }
      });
  }

  onCancelEditStep(reload: boolean = false): void {
    const dialogRef = this.dialog.open(CancelAssetUpdateDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
    });

    dialogRef.componentInstance.cancelAssetUpdateClick
      .pipe(untilDestroyed(this))
      .subscribe(({ discardChanges }) => {
        console.log('Discard Changes after Cancel Edit Step', discardChanges);
        if (discardChanges) {
          this.previousAsset.set(null);
          this.editAssetMode.set(false);
          this.infoUnitsToDelete.set([]);
          if (reload) {
            this.setupFormWithSelectedAsset();
          }
        } else {
          this.selectPreviousAsset.emit(this.previousAsset());
        }
      });
  }

  public cancelEditStep(): void {
    if (this.createAssetFlow()) {
      this.onCancelAssetCreate();
    } else if (this.editAssetMode() && this.financialAssetsForm.dirty) {
      console.log('cancelEditStep form dirty', this.financialAssetsForm.dirty);
      this.onCancelEditStep();
    } else {
      this.infoUnitsToDelete.set([]);
      this.editAssetMode.set(false);
      this.sidebarStep.set(2);
      this.selectedAssetType.set(null);
    }
  }

  public showFormData(): void {
    console.log(this.financialAssetsForm.value);
  }

  public onSelectRefObject(refObjectId: number): void {
    this.financialAssetsForm.get('id').setValue(refObjectId);
    this.financialAssetsForm.get('id').markAsDirty();
  }

  public onSelectProfile(files: File[], event): void {
    const originFile = files[0];
    this.financialAssetsForm.markAsDirty();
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

  uploadEachDocument(uploadFilesObs): void {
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
  }

  public clearProfilePicture(): void {
    this.profilePicture = undefined;
    this.profilePictureUrl.set(null);
  }

  public onSave(): void {
    if (this.documentsToUpload.length > this.countOverSizedFiles()) {
      this.uploading.set(true);
    }
    if (this.selectedAsset() && this.editAssetMode()) {
      console.log('Saving Assets');
      this.financialAssetQuery
        .updateStandardFinancialAsset(this.transformEditedAssetToFinancialAssetUpdateInput())
        .subscribe({
          next: (res) => {
            const asset = res.data.updateFinancialAsset;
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
              console.log('Uploading profile picture');
              this.financialAssetsApiService
                .uploadProfilePicture(this.profilePicture, Number(asset?.id), this.profilePictureName)
                .subscribe({
                  next: () => {
                    console.log('Profile picture uploaded successfully');
                    console.log('uploadFilesObs:', uploadFilesObs); // Add this line to log the contents of uploadFilesObs
                    if (uploadFilesObs.length > 0) {
                      forkJoin(uploadFilesObs).subscribe({
                        next: () => {
                          this.notificationService.open('financialAssets.createdSuccess1');
                          console.log('Emitted!!! with profile picture and docs');
                          this.uploading.set(false);
                          if (this.infoUnitsToDelete().length > 0) {
                            this.deleteDocuments().subscribe(() => {
                              console.log('Documents deleted');
                              this.savedAsset.emit({
                                asset: { id: asset.id } as StandardFinancialAssetOutput,
                                updateFinancialAssetsWithAttachments: true,
                              });
                              this.infoUnitsToDelete.set([]);
                              this.previousAsset.set(null);
                              this.incrementStep();
                            });
                          } else {
                            this.savedAsset.emit({
                              asset: { id: asset.id } as StandardFinancialAssetOutput,
                              updateFinancialAssetsWithAttachments: true,
                            });
                            this.incrementStep();
                          }
                        },
                        error: (err) => {
                          console.error('Error in forkJoin uploadFilesObs:', err);
                        },
                      });
                    } else {
                      this.notificationService.open('financialAssets.createdSuccess1');
                      console.log('Emitted!!! with profile picture');
                      if (this.infoUnitsToDelete().length > 0) {
                        this.deleteDocuments().subscribe(() => {
                          console.log('Documents deleted');
                          this.savedAsset.emit({
                            asset: { id: asset.id } as StandardFinancialAssetOutput,
                            updateFinancialAssetsWithAttachments: true,
                          });
                          this.infoUnitsToDelete.set([]);
                          this.previousAsset.set(null);
                          this.incrementStep();
                        });
                      } else {
                        this.savedAsset.emit({
                          asset: { id: asset.id } as StandardFinancialAssetOutput,
                          updateFinancialAssetsWithAttachments: true,
                        });
                        this.incrementStep();
                      }
                    }
                  },
                  error: (err) => {
                    console.error('Error in uploadProfilePicture:', err);
                  },
                });
            } else if (!this.profilePicture && uploadFilesObs.length > 0) {
              forkJoin(uploadFilesObs).subscribe({
                next: () => {
                  this.notificationService.open('financialAssets.createdSuccess1');
                  console.log('Emitted, with Doc Attachments');
                  this.uploading.set(false);
                  if (this.infoUnitsToDelete().length > 0) {
                    this.deleteDocuments().subscribe(() => {
                      console.log('Documents deleted');
                      this.savedAsset.emit({
                        asset: { id: asset.id } as StandardFinancialAssetOutput,
                        updateFinancialAssetsWithAttachments: true,
                      });
                      this.infoUnitsToDelete.set([]);
                      this.incrementStep();
                    });
                  } else {
                    this.savedAsset.emit({
                      asset: { id: asset.id } as StandardFinancialAssetOutput,
                      updateFinancialAssetsWithAttachments: true,
                    });
                    this.previousAsset.set(null);
                    this.incrementStep();
                  }
                },
                error: (err) => {
                  console.error('Error in forkJoin uploadFilesObs:', err);
                },
              });
            } else {
              console.log('Emitted, without Attachments');
              if (this.infoUnitsToDelete().length > 0) {
                this.deleteDocuments().subscribe(() => {
                  console.log('Documents deleted');
                  this.savedAsset.emit({
                    asset: { id: asset.id } as StandardFinancialAssetOutput,
                    updateFinancialAssetsWithAttachments: false,
                  });
                  this.infoUnitsToDelete.set([]);
                  this.incrementStep();
                  this.clearFiles();
                });
              } else {
                this.savedAsset.emit({
                  asset: { id: asset.id } as StandardFinancialAssetOutput,
                  updateFinancialAssetsWithAttachments: false,
                });
                this.incrementStep();
                this.clearFiles();
              }
            }
          },
          error: (err) => {
            console.error('Error in updateStandardFinancialAsset:', err);
          },
        });
    } else {
      this.createNewAsset();
    }
  }

  public uploadDocuments(): Observable<UploadFileData>[] {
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
          },
          error: (err) => {
            console.error('Error in forkJoin uploadFilesObs:', err);
          },
        });
      }
    }
  }

  public createNewAsset(): void {
    this.financialAssetQuery
      .createStandardFinancialAsset(
        this.transformFormToStandardFinancialAsset(),
        this.selectedAssetType().type,
      )
      .subscribe((res) => {
        let savedAsset: StandardFinancialAssetOutput;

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
          case FinancialAssetTypeEnum.OTHER:
            savedAsset = res.data.createFinancialAssetOther;
            break;
          default:
            throw new Error('Invalid asset type');
        }

        const uploadFilesObs = this.uploadService.uploadFiles({
          files: this.documentsToUpload.filter((file) => !this.isFileSizeOver(file.size, 50)),
          infoUnitCreateDTO: {
            financialAssetId: Number(savedAsset?.id),
            attachToFinancialAsset: true,
            refObjectId: Number(this.financialAssetsForm.value.id),
            category: Categories.IMPORTANT_DOCUMENT,
          },
        });

        if (this.profilePicture) {
          this.financialAssetsApiService
            .uploadProfilePicture(this.profilePicture, Number(savedAsset?.id), this.profilePictureName)
            .subscribe({
              next: () => {
                if (uploadFilesObs.length > 0) {
                  forkJoin(uploadFilesObs).subscribe({
                    next: () => {
                      this.notificationService.open('financialAssets.createdSuccess1');
                      this.uploading.set(false);
                      this.savedAsset.emit({
                        asset: { id: savedAsset.id } as StandardFinancialAssetOutput,
                        updateFinancialAssetsWithAttachments: true,
                      });
                      this.incrementStep();
                    },
                    error: (err) => {
                      console.error('Error in forkJoin uploadFilesObs:', err);
                    },
                  });
                } else {
                  this.notificationService.open('financialAssets.createdSuccess1');
                  this.savedAsset.emit({
                    asset: { id: savedAsset.id } as StandardFinancialAssetOutput,
                    updateFinancialAssetsWithAttachments: true,
                  });
                  this.incrementStep();
                }
              },
              error: (err) => {
                console.error('Error in uploadProfilePicture:', err);
              },
            });
        } else if (uploadFilesObs.length > 0) {
          forkJoin(uploadFilesObs).subscribe({
            next: () => {
              this.notificationService.open('financialAssets.createdSuccess1');
              this.uploading.set(false);
              this.savedAsset.emit({
                asset: { id: savedAsset.id } as StandardFinancialAssetOutput,
                updateFinancialAssetsWithAttachments: true,
              });
              this.incrementStep();
            },
            error: (err) => {
              console.error('Error in forkJoin uploadFilesObs:', err);
            },
          });
        } else {
          this.notificationService.open('financialAssets.createdSuccess1');
          this.savedAsset.emit({
            asset: { id: savedAsset.id } as StandardFinancialAssetOutput,
            updateFinancialAssetsWithAttachments: true,
          });
          this.incrementStep();
        }
      });
  }

  public onClose(): void {
    this.clearFiles();
    this.clearSelectAsset.emit();
    this.editAssetMode.set(false);
    this.createAssetFlow.set(false);
    this.selectedAssetType.set(null);
    this.previousAsset.set(null);
    this.sidebarStep.set(0);
    this.financialAssetsForm.reset();
  }

  public onArchiveAsset(): void {
    this.financialAssetQuery
      .archiveFinancialAsset({ id: this.selectedAsset().id.toString() })
      .subscribe((res) => {
        this.archivedAsset.emit(res.data.archiveFinancialAsset);
        this.onClose();
      });
  }

  public formSetup(): void {
    this.financialAssetsForm = this.fb.group({
      id: new FormControl(null, Validators.required),
      type: new FormControl(null, Validators.required),
      name: new FormControl('', Validators.required),
      description: new FormControl(''),
      acquisitionDate: new FormControl(null),
      location: new FormControl(null),
      marketValue: new FormControl(null),
      acquisitionValue: new FormControl(null, Validators.required),
      notes: new FormControl(null),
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
    this.formSetup();
    this.financialAssetsForm.patchValue(this.selectedAsset());
    this.selectedAssetType.set(
      this.financialAssetTypes.find((type) => type.type === this.selectedAsset().type),
    );
    console.log('Inside setupFormWithSelectedAsset form dirty', this.financialAssetsForm.dirty);
    this.financialAssetsForm.markAsPristine();
    this.financialAssetsForm.markAsUntouched();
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
    if (this.profilePicture) {
      this.clearProfilePicture();
    } else if (this.selectedAsset()?.id) {
      this.confirmDialogService
        .open(
          this.translateService.instant('financialAssets.confirmDeletePicture'),
          this.translateService.instant('views.dialogues.confirmButtonLabel'),
          this.translateService.instant('views.dialogues.cancelButtonLabel'),
          'dialog-danger',
        )
        .subscribe((value) => {
          if (value) {
            this.financialAssetsFacadeService.deleteProfilePicture(Number(this.selectedAsset().id));
            this.clearProfilePicture();
          }
        });
    }
  }
}
