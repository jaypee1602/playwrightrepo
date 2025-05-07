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
  ChangeDetectorRef,
  ViewChildren,
  QueryList,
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
import { ImageCropperComponent } from 'ngx-image-cropper';
import { Iso8601DatePipe } from '@app/shared/pipes/iso8601-date.pipe';
import { FinancialAssetsFacadeService } from '@app/shared/services/facade/financial-assets-facade.service';
import { UploadService } from '@app/shared/services/local/upload.service';
import { SharedModule } from '@app/shared/shared.module';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import {
  ConfirmDialogService,
  LanguageService,
  NotificationService,
  RefObjectService,
} from '@app/shared/services/local';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DATE_FORMATS } from '@app/shared/constants';
import { NumberFormatterDirective } from '@app/shared/directives/input-transformation/number-formatter.directive';
import { MaxNumberDirective } from '@app/shared/directives/input-transformation/max-number.directive';
import {
  FinancialAssetCreateResponse,
  FinancialAsset,
  StandardFinancialAsset,
  StandardFinancialAssetOutput,
  InstitutionalFinancialAsset,
  InstitutionalFinancialAssetUpdateInput,
  StandardFinancialAssetUpdateInput,
  AssetCategoryEnum,
  AssetCategory,
  RetirementProvisionFinancialAsset,
  CompanyFinancialAsset,
  CryptoCurrencyFinancialAsset,
  CompanyFinancialAssetUpdateInput,
  CryptoCurrencyFinancialAssetUpdateInput,
  RetirementProvisionFinancialAssetUpdateInput,
  RealEstateFinancialAsset,
  RealEstateFinancialAssetUpdateInput,
  FinancialAssetUpdateInput,
} from '@app/shared/grapql/graphql-types/financial-assets.graphql-type';
import currency from 'currency.js';
import { FinancialAssetsGraphqlService } from '@app/shared/services/graphql/financial-assets.graphql.service';
import { FinancialAssetsApiService, InformationUnitsApiService } from '@app/shared/services/api';
import { debounceTime, combineLatest, finalize, forkJoin, map, Observable, Subject } from 'rxjs';
import { InfoUnitFacadeService } from '@app/shared/services/facade';
import { FileUploadModule } from '@app/shared/components/file-upload/file-upload.module';
import { HttpClient } from '@angular/common/http';
import { MutationResult } from 'apollo-angular';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { NoNegativeDirective } from '@app/shared/directives/input-transformation/no-negative.directive';
import { ThousandSeparatorDirective } from '@app/shared/directives/input-transformation/thousand-separator.directive';
import { FinancialAssetsImageCropperComponent } from '../financial-assets-image-cropper/financial-assets-image-cropper.component';
import {
  CancelAssetUpdateAction,
  CancelAssetUpdateDialogComponent,
} from './dialog/cancel-asset-update.dialog.component';
import { ToastNotificationsService } from '@teal-ui';
import { faro } from '@grafana/faro-web-sdk';

export enum SidebarMode {
  CREATE = 'create-mode',
  EDIT = 'edit-mode',
}

export enum FinAssetSidebarField {
  ACQUISITION_DATE = 'acquisitionDateInput',
  ACQUISITION_LOCATION = 'acquisitionLocationInput',
  WALLET = 'walletInput',
  TOKEN_AMOUNT = 'tokenAmountInput',
  PROVIDER = 'providerInput',
}

@UntilDestroy()
@Component({
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    ReactiveFormsModule,
    SharedModule,
    RefObjectSelectModule,
    FileUploadModule,
    ImageCropperComponent,
    PipesModule,
    NumberFormatterDirective,
    NoNegativeDirective,
    ThousandSeparatorDirective,
    MaxNumberDirective,
  ],
  selector: 'do-financial-assets-sidebar-ng',
  templateUrl: 'financial-assets-sidebar-ng.component.html',
  styleUrls: [
    './financial-assets-sidebar-ng.component.scss',
    '../../../../../../projects/teal-ui/src/lib/button/button.component.scss',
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

  @ViewChild('freeMortgageLien', { read: NumberFormatterDirective })
  freeMortgageLien!: NumberFormatterDirective;

  @ViewChildren(NumberFormatterDirective) numberFormatterDirectives!: QueryList<NumberFormatterDirective>;

  @ViewChildren(ThousandSeparatorDirective)
  thousandSeparatorDirectives!: QueryList<ThousandSeparatorDirective>;

  public assetTypeEnum = FinancialAssetTypeEnum; // For use in template

  public assetCategoryEnum = AssetCategoryEnum; // For use in template

  public financialAssetTypes: FinancialAssetTypeObject[] = [];

  public financialAssetTypePairs: [FinancialAssetTypeObject, FinancialAssetTypeObject | null][] = [];

  private profilePictureName: string;

  public profilePicture: File | Blob;

  public financialAssetsForm = signal<FormGroup>(new FormGroup({}));

  public typeName = new Subject();

  public dialogRef: MatDialogRef<FinancialAssetsImageCropperComponent>;

  public submitting = false;

  public documentsToUpload: File[] = [];

  private financialAssetTypeEnum = FinancialAssetTypeEnum;

  get acquisitionValue(): number {
    return this.financialAssetsForm().get('acquisitionValue').value;
  }

  get nameControl(): FormControl {
    return this.financialAssetsForm().get('name') as FormControl<string>;
  }

  public selectedAsset = input<FinancialAsset | null>(null);

  public queuedAsset = input<FinancialAsset | null>(null);

  public focusField = input<string | null>(null);

  public clearFocusField = output<void>();

  public clearQueuedAsset = output<void>();

  public canSetToActive = output<boolean>();

  public clearSelectAsset = output<void>();

  public selectPreviousAsset = output<FinancialAsset>();

  public savedAsset = output<{
    asset: StandardFinancialAssetOutput;
    updateFinancialAssetsWithAttachments: boolean;
  }>();

  public archivedAsset = output<StandardFinancialAssetOutput>();

  public sidebarIsVisible = output<boolean>();

  public allRefObjectIds = signal<string[]>([]);

  public currentLocale = signal<string>('de-DE');

  public formattedAcquisitionValue = signal<string>('');

  public profilePictureUrl = signal<SafeUrl | null>(null);

  private infoUnitsToDelete = signal<InformationUnit[]>([]);

  public editAssetMode = signal<boolean>(false);

  public createAssetMode = signal<boolean>(false);

  public sidebarStep = signal<number>(0);

  public selectedAssetType = signal<FinancialAssetTypeObject | null>(null);

  public assetCategory = signal<AssetCategory>(AssetCategoryEnum.STANDARD);

  public profilePictureDeleted = signal<boolean>(false);

  public profilePictureChanged = signal<boolean>(false);

  public assetInfoUnits = signal<InformationUnit[]>([]);

  public abortedCancelEditStep = signal<boolean>(false);

  public deletedProfilePicture = signal<boolean>(false);

  public uploading = signal<boolean>(false);

  public uploadingPicture = signal<boolean>(false);

  public refObjectName = computed(() =>
    this.refObjectService.getRefObjectName(Number(this.selectedAsset()?.unitId)),
  );

  public displayedExistingInfoUnits = computed(() => {
    return this.assetInfoUnits().filter(
      (infoUnit) => !this.infoUnitsToDelete().some((toDelete) => toDelete.id === infoUnit.id),
    );
  });

  public computedViewMode = computed(
    () => !this.editAssetMode() && !this.createAssetMode() && this.selectedAsset() !== null,
  );

  public isSidebarVisible = computed(
    () => this.editAssetMode() || this.createAssetMode() || this.computedViewMode(),
  );

  public computedAssetType = computed(() => {
    const selectedAsset = this.selectedAsset();
    const selectedAssetType = this.selectedAssetType();

    if (selectedAssetType && !selectedAsset) {
      return selectedAssetType;
    }

    if (selectedAsset) {
      const assetType = this.financialAssetTypeEnum[selectedAsset.type];

      return this.financialAssetTypes.find((asset) => asset.type === assetType);
    }

    return null;
  });

  public computedRefObjectId = computed(() => {
    if (this.selectedAsset() && !this.financialAssetsForm().get('unitId').dirty) {
      return this.selectedAsset().unitId;
    }
    return this.financialAssetsForm().get('unitId').value;
  });

  public isPictureDirty = computed(() => {
    return this.profilePictureChanged();
  });

  public sidebarVisibilityEffect(): void {
    effect(
      () => {
        this.sidebarIsVisible.emit(this.isSidebarVisible());
      },
      { allowSignalWrites: true, injector: this.injector },
    );
  }

  public handleQueuedAssetEffect(): void {
    effect(
      () => {
        const queuedAsset = this.queuedAsset();
        if (queuedAsset !== null && (this.isPictureDirty() || this.financialAssetsForm().dirty)) {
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
        if (selectedAsset !== null && !untracked(() => this.createAssetMode())) {
          this.profilePictureChanged.set(false);
          this.clearProfilePicture();
          untracked(() => this.handleSelectedAsset(selectedAsset));
        } else if (
          selectedAsset !== null &&
          untracked(() => this.createAssetMode()) &&
          untracked(() => this.sidebarStep()) === 2
        ) {
          this.loadInfoUnits(selectedAsset.id);
        } else if (
          untracked(() => this.createAssetMode()) &&
          selectedAsset !== null &&
          untracked(() => this.sidebarStep()) === 1
        ) {
          this.onCancelAssetCreate();
        } else if (
          untracked(() => this.createAssetMode()) &&
          selectedAsset !== null &&
          untracked(() => this.sidebarStep()) === 0
        ) {
          this.onCloseCreateMode();
        }

        if (selectedAsset !== null) {
          this.canSetToActive.emit(false);
        }
      },
      { allowSignalWrites: true, injector: this.injector },
    );
  }

  public focusFieldEffect(): void {
    effect(
      () => {
        const focusField = this.focusField();
        if (focusField !== null) {
          this.focusInputField(focusField);
        }
      },
      { allowSignalWrites: true, injector: this.injector },
    );
  }

  constructor(
    private readonly financialAssetsFacadeService: FinancialAssetsFacadeService,
    private financialAssetQuery: FinancialAssetsGraphqlService,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private infoUnitApiService: InformationUnitsApiService,
    private financialAssetsApiService: FinancialAssetsApiService,
    private confirmDialogService: ConfirmDialogService,
    private translateService: TranslateService,
    private fb: FormBuilder,
    private iso8601DatePipe: Iso8601DatePipe,
    private uploadService: UploadService,
    private dialog: MatDialog,
    private sanitizer: DomSanitizer,
    private languageService: LanguageService,
    private notificationService: NotificationService,
    private toastService: ToastNotificationsService,
    private refObjectService: RefObjectService,
    private injector: Injector,
    private cdr: ChangeDetectorRef,
  ) {
    effect(() => {
      if (this.financialAssetsForm().dirty || this.isPictureDirty()) {
        this.canSetToActive.emit(false);
      } else {
        this.canSetToActive.emit(true);
      }
    });
  }

  ngOnInit(): void {
    this.currentLocale.set(this.languageService.getCurrentLocale());
    this.financialAssetTypes = this.financialAssetsFacadeService.getFinancialAssetTypes();
    this.formSetup();
    this.getFinancialAssetTypePairs();
    this.handleSelectedAssetEffect();
    this.handleQueuedAssetEffect();
    this.sidebarVisibilityEffect();
    this.focusFieldEffect();
    this.refObjectService.getAllRefObjects().subscribe((refObjects) => {
      this.allRefObjectIds.set(refObjects.map((refObject) => refObject.id.toString()));
    });
    this.typeName.pipe(untilDestroyed(this), debounceTime(800)).subscribe(() => {
      this.checkFormNameValidity();
    });
  }

  private handleSelectedAsset(selectedAsset: FinancialAsset): void {
    this.setupFormWithSelectedAsset();
    this.loadInfoUnits(selectedAsset.id);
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

  public isFormDirty(): boolean {
    if (this.profilePictureChanged()) {
      return true;
    }
    return this.financialAssetsForm().dirty;
  }

  public focusInputField(focusField: string): void {
    this.toggleEditStep();
    setTimeout(() => {
      const acquisitionDateInput = document.getElementById(FinAssetSidebarField.ACQUISITION_DATE);
      const locationInput = document.getElementById(FinAssetSidebarField.ACQUISITION_LOCATION);
      const walletInput = document.getElementById(FinAssetSidebarField.WALLET);
      const tokenAmountInput = document.getElementById(FinAssetSidebarField.TOKEN_AMOUNT);
      const providerInput = document.getElementById(FinAssetSidebarField.PROVIDER);

      switch (focusField) {
        case FinAssetSidebarField.ACQUISITION_DATE:
          if (acquisitionDateInput) {
            acquisitionDateInput.focus();
            this.clearFocusField.emit();
          }
          break;
        case FinAssetSidebarField.ACQUISITION_LOCATION:
          if (locationInput) {
            locationInput.focus();
            this.clearFocusField.emit();
          }
          break;
        case FinAssetSidebarField.WALLET:
          if (walletInput) {
            walletInput.focus();
            this.clearFocusField.emit();
          }
          break;
        case FinAssetSidebarField.TOKEN_AMOUNT:
          if (tokenAmountInput) {
            tokenAmountInput.focus();
            this.clearFocusField.emit();
          }
          break;
        case FinAssetSidebarField.PROVIDER:
          if (providerInput) {
            providerInput.focus();
            this.clearFocusField.emit();
          }
          break;
        default:
          break;
      }
    }, 0); // setTimeout to ensure the element is present
  }

  public toggleCreateAssetFlow(): void {
    if (this.profilePictureChanged()) {
      this.profilePictureChanged.set(false);
    }
    if (this.editAssetMode() && this.sidebarStep() === 1 && this.financialAssetsForm().touched) {
      this.onCancelAssetEntry();
    } else if (this.createAssetMode() && this.sidebarStep() === 0) {
      this.createAssetMode.set(false);
    } else if (this.computedViewMode()) {
      this.onToggleCreateAssetFlow();
      this.clearSelectAsset.emit();
    } else {
      this.onClose();
      this.createAssetMode.set(true);
    }
  }

  public selectAssetType(type: FinancialAssetTypeEnum): void {
    const selectedAssetObject = this.financialAssetTypes.find((asset) => asset.type === type);
    this.selectedAssetType.set(selectedAssetObject);
    if (
      type === FinancialAssetTypeEnum.LOAN ||
      type === FinancialAssetTypeEnum.BANK_ACCOUNT ||
      type === FinancialAssetTypeEnum.INVESTMENT_ACCOUNT
    ) {
      this.assetCategory.set(AssetCategoryEnum.INSTITUTIONAL);
    } else if (type === FinancialAssetTypeEnum.CRYPTO_CURRENCY) {
      this.assetCategory.set(AssetCategoryEnum.CRYPTO_CURRENCY);
    } else if (type === FinancialAssetTypeEnum.RETIREMENT_PROVISION) {
      this.assetCategory.set(AssetCategoryEnum.RETIREMENT_PROVISION);
    } else if (type === FinancialAssetTypeEnum.PRIVATE_EQUITY) {
      this.assetCategory.set(AssetCategoryEnum.PRIVATE_EQUITY);
    } else if (type === FinancialAssetTypeEnum.REAL_ESTATE) {
      this.assetCategory.set(AssetCategoryEnum.REAL_ESTATE);
    } else {
      this.assetCategory.set(AssetCategoryEnum.STANDARD);
    }
    this.financialAssetsForm().get('type').setValue(type);
    this.financialAssetsForm().get('type').markAsDirty();
  }

  public selectAssetTypeComputed(type: FinancialAssetTypeEnum): void {
    const selectedAssetObject = this.financialAssetTypes.find((asset) => asset.type === type);
    this.selectedAssetType.set(selectedAssetObject);
    if (
      type === FinancialAssetTypeEnum.LOAN ||
      type === FinancialAssetTypeEnum.BANK_ACCOUNT ||
      type === FinancialAssetTypeEnum.INVESTMENT_ACCOUNT
    ) {
      this.assetCategory.set(AssetCategoryEnum.INSTITUTIONAL);
    } else if (type === FinancialAssetTypeEnum.CRYPTO_CURRENCY) {
      this.assetCategory.set(AssetCategoryEnum.CRYPTO_CURRENCY);
    } else if (type === FinancialAssetTypeEnum.RETIREMENT_PROVISION) {
      this.assetCategory.set(AssetCategoryEnum.RETIREMENT_PROVISION);
    } else if (type === FinancialAssetTypeEnum.PRIVATE_EQUITY) {
      this.assetCategory.set(AssetCategoryEnum.PRIVATE_EQUITY);
    } else {
      this.assetCategory.set(AssetCategoryEnum.STANDARD);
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
    setTimeout(() => {
      this.financialAssetsForm().controls.unitId.markAsPristine();
      this.financialAssetsForm().controls.unitId.markAsUntouched();
    }, 500);
  }

  onCancelAssetCreate(): void {
    const dialogRef = this.dialog.open(CancelAssetUpdateDialogComponent, {
      width: 'fit-content',
      panelClass: 'dialog-centered',
    });

    dialogRef.componentInstance.cancelAssetUpdateClick.pipe(untilDestroyed(this)).subscribe((action) => {
      if (action === CancelAssetUpdateAction.DISCARD) {
        this.handleDiscardChangesOnCreate();
      } else if (action === CancelAssetUpdateAction.KEEP) {
        this.handleKeepChangesOnCreate();
      }
    });
  }

  private handleDiscardChangesOnCreate(): void {
    this.createAssetMode.set(false);
    this.onCloseCreateMode();
  }

  private handleKeepChangesOnCreate(): void {
    this.clearSelectAsset.emit();
  }

  onCancelAssetEntry(): void {
    const dialogRef = this.dialog.open(CancelAssetUpdateDialogComponent, {
      width: 'fit-content',
      panelClass: 'dialog-centered',
    });

    dialogRef.componentInstance.cancelAssetUpdateClick.pipe(untilDestroyed(this)).subscribe((action) => {
      if (action === CancelAssetUpdateAction.DISCARD) {
        this.handleDiscardChanges();
      } else if (action === CancelAssetUpdateAction.KEEP) {
        this.handleKeepChanges();
      }
    });
  }

  private handleDiscardChanges(): void {
    this.clearFiles();
    this.editAssetMode.set(false);
    this.createAssetMode.set(true);
    this.onClose();
  }

  private handleKeepChanges(): void {
    this.createAssetMode.set(false);
  }

  private presentErrorNotification(e: Error): void {
    this.toastService.addToast({
      type: 'error',
      message: e.message,
      title: 'An error has occurred.',
    });
  }

  onCancelEditStep(): void {
    const dialogRef = this.dialog.open(CancelAssetUpdateDialogComponent, {
      width: 'fit-content',
      panelClass: 'dialog-centered',
    });

    dialogRef.componentInstance.cancelAssetUpdateClick.pipe(untilDestroyed(this)).subscribe((action) => {
      if (action === CancelAssetUpdateAction.DISCARD) {
        this.handleDiscardChangesOnEdit();
      }
    });
  }

  private handleDiscardChangesOnEdit(): void {
    this.clearQueuedAsset.emit();
    this.editAssetMode.set(false);
    this.clearFiles();
    this.clearProfilePicture();
    this.sidebarStep.set(2);
    this.infoUnitsToDelete.set([]);
    this.clearFocusField.emit();
    this.selectedAssetType.set(null);
    this.financialAssetsForm().reset();
  }

  onCancelEditStepOnAssetChange(): void {
    const dialogRef = this.dialog.open(CancelAssetUpdateDialogComponent, {
      width: 'fit-content',
      panelClass: 'dialog-centered',
    });

    dialogRef.componentInstance.cancelAssetUpdateClick.pipe(untilDestroyed(this)).subscribe((action) => {
      if (action === CancelAssetUpdateAction.DISCARD) {
        this.handleDiscardChangesOnAssetChange();
      } else {
        this.clearQueuedAsset.emit();
      }
    });
  }

  private handleDiscardChangesOnAssetChange(): void {
    this.resetSidebar(SidebarMode.EDIT);
    this.clearProfilePicture();
    this.financialAssetsForm().reset();
    this.abortedCancelEditStep.set(true);
    this.canSetToActive.emit(true);
  }

  private resetSidebar(mode: SidebarMode): void {
    if (mode === SidebarMode.EDIT) {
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
    } else if (this.editAssetMode() && this.financialAssetsForm().dirty) {
      this.onCancelEditStep();
    } else {
      this.clearFocusField.emit();
      this.infoUnitsToDelete.set([]);
      this.editAssetMode.set(false);
      this.profilePictureChanged.set(false);
      this.sidebarStep.set(2);
      this.clearFiles();
      this.selectedAssetType.set(null);
    }
  }

  public onSelectRefObject(refObjectId: number): void {
    this.financialAssetsForm().get('unitId').setValue(refObjectId);
    this.financialAssetsForm().get('unitId').markAsDirty();
  }

  public onSelectRefObjectProgramatically(refObjectId: number): void {
    this.financialAssetsForm().get('unitId').setValue(refObjectId);
  }

  public onSelectProfile(files: File[], event): void {
    const originFile = files[0];
    this.profilePictureName = originFile.name;
    const reader = new FileReader();
    reader.readAsDataURL(originFile);
    reader.onload = (_event) => {
      if (this.isFileSizeOver(originFile.size, 5)) {
        this.uploadService
          .compressImage(_event.target.result as string, originFile)
          .then((compressedFile) => {
            this.cropCompressedImage(compressedFile, event);
          });
      } else {
        this.cropCompressedImage(originFile, event);
      }
    };
  }

  public onDateChange(event: MatDatepickerInputEvent<Date>) {
    const acquisitionDateControl = this.financialAssetsForm().get('acquisitionDate');
    const selectedDate = event.value;
    acquisitionDateControl?.setValue(this.iso8601DatePipe.transform(selectedDate));
  }

  public uploadEachDocument(uploadFilesObs): void {
    const countOverSizeFiles = this.countOverSizedFiles();
    uploadFilesObs.forEach((fileState, index) => {
      fileState.pipe(untilDestroyed(this)).subscribe(() => {
        if (index === uploadFilesObs.length + countOverSizeFiles - 1) {
          this.notificationService.open('financialAssets.createdSuccess2');
          this.financialAssetsFacadeService.fetchFinancialAssets(null, false, false);
        }
      });
    });
  }

  public clearFiles(): void {
    this.documentsToUpload = [];
    this.assetInfoUnits.set([]);
  }

  public clearProfilePicture(): void {
    this.profilePicture = undefined;
    this.profilePictureUrl.set(null);
    this.profilePictureChanged.set(false);
  }

  public onSave(): void {
    if (this.documentsToUpload.length > this.countOverSizedFiles()) {
      this.uploading.set(true);
    }
    if (this.infoUnitsToDelete().length > 0 && this.editAssetMode() && this.selectedAsset()) {
      this.deleteDocuments();
    } else if (this.selectedAsset() && this.editAssetMode()) {
      this.saveEditedAsset();
    } else {
      this.createNewAsset();
    }
  }

  private saveEditedAsset(): void {
    const updateInput = this.transformEditedAssetToFinancialAssetUpdateInput();

    if (this.financialAssetsForm().dirty) {
      this.financialAssetQuery.updateFinancialAsset(updateInput).subscribe({
        next: (res) => this.handleSaveSuccess(res.data.updateFinancialAsset),
        error: (err) => {
          this.presentErrorNotification(err);
          faro.api?.pushError(err);
        },
      });
    } else {
      this.handleSaveSuccess(this.selectedAsset());
    }
  }

  private handleSaveSuccess(asset: FinancialAsset): void {
    let uploadFilesObs: Observable<UploadFileData>[] = [];
    this.editAssetMode.set(false);
    if (this.documentsToUpload.length > 0) {
      uploadFilesObs = this.uploadService.uploadFiles({
        skipRedirect: true,
        files: this.documentsToUpload.filter((file) => !this.isFileSizeOver(file.size, 50)),
        infoUnitCreateDTO: {
          financialAssetId: Number(asset?.id),
          attachToFinancialAsset: true,
          refObjectId: Number(asset?.unitId),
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
      this.emitSavedAsset(asset, true);
    }
  }

  private deleteProfilePicture(
    asset: StandardFinancialAssetOutput,
    uploadFilesObs: Observable<UploadFileData>[],
  ): void {
    this.financialAssetsApiService.deleteFinancialAssetImage(Number(asset?.id)).subscribe({
      next: () => this.handleProfilePictureDeletionSuccess(uploadFilesObs, asset),
      error: (err) => {
        this.presentErrorNotification(err);
        faro.api?.pushError(err);
      },
    });
  }

  private uploadProfilePicture(
    asset: StandardFinancialAssetOutput,
    uploadFilesObs: Observable<UploadFileData>[],
  ): void {
    this.uploadingPicture.set(true);
    this.financialAssetsApiService
      .uploadProfilePicture(this.profilePicture, Number(asset?.id), this.profilePictureName)
      .subscribe({
        next: () => this.handleProfilePictureUploadSuccess(uploadFilesObs, asset),
        error: (err) => {
          this.presentErrorNotification(err);
          faro.api?.pushError(err);
        },
      });
  }

  private handleProfilePictureUploadSuccess(
    uploadFilesObs: Observable<UploadFileData>[],
    asset: StandardFinancialAssetOutput,
  ): void {
    this.uploadingPicture.set(false);
    this.clearProfilePicture();
    if (uploadFilesObs.length > 0) {
      forkJoin(uploadFilesObs).subscribe({
        next: () => this.emitSavedAsset(asset, true),
        error: (err) => {
          this.presentErrorNotification(err);
          faro.api?.pushError(err);
        },
      });
    } else {
      this.emitSavedAsset(asset, true);
    }
  }

  private handleProfilePictureDeletionSuccess(
    uploadFilesObs: Observable<UploadFileData>[],
    asset: StandardFinancialAssetOutput,
  ): void {
    this.clearProfilePicture();
    if (uploadFilesObs.length > 0) {
      forkJoin(uploadFilesObs).subscribe({
        next: () => this.emitSavedAsset(asset, true),
        error: (err) => {
          this.presentErrorNotification(err);
          faro.api?.pushError(err);
        },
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
      error: (err) => {
        this.presentErrorNotification(err);
        faro.api?.pushError(err);
      },
    });
  }

  private emitSavedAsset(
    asset: StandardFinancialAssetOutput,
    updateFinancialAssetsWithAttachments: boolean,
  ): void {
    this.financialAssetsForm().reset();
    this.clearQueuedAsset.emit();
    this.savedAsset.emit({
      asset: { id: asset.id } as StandardFinancialAssetOutput,
      updateFinancialAssetsWithAttachments,
    });
    this.incrementStep();
    this.clearFiles();
    this.uploading.set(false);
  }

  public removeLocalDocument(documentName: string): void {
    this.documentsToUpload = this.documentsToUpload?.filter((document) => document.name !== documentName);
  }

  public removeInfoUnit(infoUnit: InformationUnit): void {
    this.financialAssetsForm().markAsDirty();
    this.infoUnitsToDelete.update((infoUnits) => [...infoUnits, infoUnit]);
  }

  public deleteDocuments(): void {
    const deleteObservables = this.infoUnitsToDelete().map((infoUnit) => this.deleteInfoUnit(infoUnit));

    forkJoin(deleteObservables)
      .pipe(finalize(() => this.onDeleteDocumentsFinalize()))
      .subscribe();
  }

  private deleteInfoUnit(infoUnit: InformationUnit): Observable<void> {
    return this.infoUnitApiService.deleteInfoUnit(infoUnit.id).pipe(
      map(() => {
        this.assetInfoUnits.update((assetInfoUnits) =>
          assetInfoUnits.filter((unit) => unit.id !== infoUnit.id),
        );
      }),
    );
  }

  private onDeleteDocumentsFinalize(): void {
    this.infoUnitsToDelete.set([]);
    this.financialAssetsForm().markAsPristine();
    this.financialAssetsForm().markAsUntouched();
    this.saveEditedAsset();
  }

  public onSelectFiles(files: File[], fromViewMode = false): void {
    if (files?.length) {
      this.financialAssetsForm().markAsDirty();
      this.financialAssetsForm().markAsTouched();
      this.documentsToUpload = [...this.documentsToUpload, ...files];
    }

    if (fromViewMode) {
      let uploadFilesObs: Observable<UploadFileData>[] = [];
      if (this.documentsToUpload.length > 0) {
        this.uploading.set(true);
        uploadFilesObs = this.uploadService.uploadFiles({
          skipRedirect: true,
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
            this.notificationService.open('financialAssets.uploadDocumentsSuccess');
            this.financialAssetsForm().markAsPristine();
            this.financialAssetsForm().markAsUntouched();
            this.savedAsset.emit({
              asset: { id: this.selectedAsset().id } as StandardFinancialAssetOutput,
              updateFinancialAssetsWithAttachments: true,
            });
            this.uploading.set(false);
            this.clearFiles();
          },
          error: (err) => {
            this.presentErrorNotification(err);
            faro.api?.pushError(err);
          },
        });
      }
    }
  }

  public createNewAsset(): void {
    if (this.assetCategory() === AssetCategoryEnum.STANDARD) {
      this.financialAssetQuery
        .createStandardFinancialAsset(
          this.transformFormToStandardFinancialAsset(),
          FinancialAssetTypeEnum[this.selectedAssetType().type],
        )
        .subscribe({
          next: (res) => this.handleCreateSuccess(res),
          error: (err) => {
            this.presentErrorNotification(err);
            faro.api?.pushError(err);
          },
        });
    } else if (this.assetCategory() === AssetCategoryEnum.REAL_ESTATE) {
      this.financialAssetQuery
        .createRealEstateFinancialAsset(this.transformFormToRealEstateFinancialAsset())
        .subscribe({
          next: (res: MutationResult<FinancialAssetCreateResponse<FinancialAssetTypeEnum>>) =>
            this.handleCreateSuccess(res),
          error: (err) => {
            this.presentErrorNotification(err);
            faro.api?.pushError(err);
          },
        });
    } else if (this.assetCategory() === AssetCategoryEnum.PRIVATE_EQUITY) {
      this.financialAssetQuery
        .createCompanyFinancialAsset(this.transformFormToCompanyFinancialAsset())
        .subscribe({
          next: (res: MutationResult<FinancialAssetCreateResponse<FinancialAssetTypeEnum>>) =>
            this.handleCreateSuccess(res),
          error: (err) => {
            this.presentErrorNotification(err);
            faro.api?.pushError(err);
          },
        });
    } else if (this.assetCategory() === AssetCategoryEnum.CRYPTO_CURRENCY) {
      this.financialAssetQuery
        .createCryptoCurrencyFinancialAsset(this.transformFormToCryptoCurrencyFinancialAsset())
        .subscribe({
          next: (res: MutationResult<FinancialAssetCreateResponse<FinancialAssetTypeEnum>>) =>
            this.handleCreateSuccess(res),
          error: (err) => {
            this.presentErrorNotification(err);
            faro.api?.pushError(err);
          },
        });
    } else if (this.assetCategory() === AssetCategoryEnum.RETIREMENT_PROVISION) {
      this.financialAssetQuery
        .createRetirementProvisionFinancialAsset(this.transformFormToRetirementProvisionFinancialAsset())
        .subscribe({
          next: (res: MutationResult<FinancialAssetCreateResponse<FinancialAssetTypeEnum>>) =>
            this.handleCreateSuccess(res),
          error: (err) => {
            this.presentErrorNotification(err);
            faro.api?.pushError(err);
          },
        });
    } else if (this.assetCategory() === AssetCategoryEnum.INSTITUTIONAL) {
      this.financialAssetQuery
        .createInstitutionalFinancialAsset(
          this.transformFormToInstitutionalFinancialAsset(),
          FinancialAssetTypeEnum[this.selectedAssetType().type],
        )
        .subscribe({
          next: (res) => this.handleCreateSuccess(res),
          error: (err) => {
            this.presentErrorNotification(err);
            faro.api?.pushError(err);
          },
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
      case FinancialAssetTypeEnum.PRIVATE_EQUITY:
        savedAsset = res.data.createFinancialAssetPrivateEquity;
        break;
      case FinancialAssetTypeEnum.RETIREMENT_PROVISION:
        savedAsset = res.data.createFinancialAssetRetirementProvision;
        break;
      case FinancialAssetTypeEnum.CRYPTO_CURRENCY:
        savedAsset = res.data.createFinancialAssetCryptoCurrency;
        break;
      default:
        throw new Error('Invalid asset type');
    }

    this.createAssetMode.set(false);
    this.editAssetMode.set(true);
    this.handleSaveSuccess(savedAsset);
  }

  public onClose(): void {
    this.clearFiles();
    this.clearSelectAsset.emit();
    this.editAssetMode.set(false);
    this.createAssetMode.set(false);
    this.selectedAssetType.set(null);
    this.sidebarStep.set(0);
    this.financialAssetsForm().reset();
  }

  public onCloseCreateMode(): void {
    this.clearFiles();
    this.editAssetMode.set(false);
    this.createAssetMode.set(false);
    this.selectedAssetType.set(null);
    this.sidebarStep.set(0);
    this.financialAssetsForm().reset();
  }

  public onToggleCreateAssetFlow(): void {
    this.clearFiles();
    this.editAssetMode.set(false);
    this.selectedAssetType.set(null);
    this.sidebarStep.set(0);
    this.financialAssetsForm().reset();
    this.createAssetMode.set(true);
  }

  public onArchiveAsset(): void {
    this.financialAssetQuery
      .archiveFinancialAsset({ id: this.selectedAsset().id.toString() })
      .subscribe((res) => {
        this.emitSavedAsset(res.data.archiveFinancialAsset, true);
        this.notificationService.open('financialAssets.archivedSuccess');
        this.onClose();
      });
  }

  public createAssetStartEntry(): void {
    this.formSetup();
    this.incrementStep();
  }

  private calculateFreeMortgageLien(): void {
    combineLatest([
      this.financialAssetsForm().get('originalMortgageAmount').valueChanges,
      this.financialAssetsForm().get('currentLoanBalance').valueChanges,
    ])
      .pipe(untilDestroyed(this))
      .subscribe(([originalMortgageAmount, currentLoanBalance]) => {
        const substract =
          this.languageService.cleanUpCurrencyValue(originalMortgageAmount) -
          this.languageService.cleanUpCurrencyValue(currentLoanBalance);
        const transformedSubstract = this.languageService.tranformDecimalSeparator(
          currency(substract)?.value?.toString(),
        );
        this.financialAssetsForm().get('freeMortgageLien').setValue(transformedSubstract);
        this.freeMortgageLien.transformAndSetValue();
      });
  }

  public formSetup(): void {
    if (this.selectedAsset() !== null) {
      if (this.selectedAsset().assetCategory === AssetCategoryEnum.CRYPTO_CURRENCY) {
        this.assetCategory.set(AssetCategoryEnum.CRYPTO_CURRENCY);
      } else if (this.selectedAsset().assetCategory === AssetCategoryEnum.RETIREMENT_PROVISION) {
        this.assetCategory.set(AssetCategoryEnum.RETIREMENT_PROVISION);
      } else if (this.selectedAsset().assetCategory === AssetCategoryEnum.PRIVATE_EQUITY) {
        this.assetCategory.set(AssetCategoryEnum.PRIVATE_EQUITY);
      } else if (this.selectedAsset().assetCategory === AssetCategoryEnum.REAL_ESTATE) {
        this.assetCategory.set(AssetCategoryEnum.REAL_ESTATE);
      } else {
        this.assetCategory.set(
          this.selectedAsset().assetCategory === AssetCategoryEnum.INSTITUTIONAL
            ? AssetCategoryEnum.INSTITUTIONAL
            : AssetCategoryEnum.STANDARD,
        );
      }
    }

    if (this.assetCategory() === AssetCategoryEnum.STANDARD) {
      this.financialAssetsForm.set(
        this.fb.group({
          unitId: new FormControl(null, Validators.required),
          type: new FormControl(null, Validators.required),
          name: new FormControl('', Validators.required),
          acquisitionDate: new FormControl(null),
          location: new FormControl(null),
          marketValue: new FormControl(null),
          acquisitionValue: new FormControl(null, Validators.required),
          notes: new FormControl(null),
        }),
      );
    } else if (this.assetCategory() === AssetCategoryEnum.INSTITUTIONAL) {
      this.financialAssetsForm.set(
        this.fb.group({
          unitId: new FormControl(null, Validators.required),
          type: new FormControl(null, Validators.required),
          name: new FormControl('', Validators.required),
          notes: new FormControl(''),
          marketValue: new FormControl(null, Validators.required),
          provider: new FormControl(''),
        }),
      );
      if (this.selectedAssetType()?.type === this.assetTypeEnum.INVESTMENT_ACCOUNT) {
        this.financialAssetsForm().addControl('acquisitionValue', this.fb.control('', Validators.required));
      }
    } else if (this.assetCategory() === AssetCategoryEnum.REAL_ESTATE) {
      this.financialAssetsForm.set(
        this.fb.group({
          unitId: new FormControl(null, Validators.required),
          type: new FormControl(null, Validators.required),
          name: new FormControl('', Validators.required),
          location: new FormControl(null),
          marketValue: new FormControl(null),
          acquisitionValue: new FormControl(null, Validators.required),
          acquisitionDate: new FormControl(null),
          freeMortgageLien: new FormControl(null),
          originalMortgageAmount: new FormControl(null),
          currentLoanBalance: new FormControl(null),
          notes: new FormControl(null),
          numberOfResidentialUnits: new FormControl(null),
          yearOfConstruction: new FormControl(null),
          surfaceArea: new FormControl(null),
        }),
      );
      this.calculateFreeMortgageLien();
    } else if (this.assetCategory() === AssetCategoryEnum.CRYPTO_CURRENCY) {
      this.financialAssetsForm.set(
        this.fb.group({
          unitId: new FormControl(null, Validators.required),
          type: new FormControl(null, Validators.required),
          name: new FormControl('', Validators.required),
          wallet: new FormControl(''),
          acquisitionDate: new FormControl(null),
          acquisitionValue: new FormControl(null, Validators.required),
          tokenAmount: new FormControl(null, Validators.required),
          tokenValue: new FormControl(null, Validators.required),
          notes: new FormControl(null),
        }),
      );
    } else if (this.assetCategory() === AssetCategoryEnum.RETIREMENT_PROVISION) {
      this.financialAssetsForm.set(
        this.fb.group({
          unitId: new FormControl(null, Validators.required),
          type: new FormControl(null, Validators.required),
          name: new FormControl('', Validators.required),
          provider: new FormControl(''),
          acquisitionValue: new FormControl(null, Validators.required),
          acquisitionDate: new FormControl(null),
          maturityBenefit: new FormControl(null),
          repurchaseValue: new FormControl(null),
          notes: new FormControl(null),
        }),
      );
    } else if (this.assetCategory() === AssetCategoryEnum.PRIVATE_EQUITY) {
      this.financialAssetsForm.set(
        this.fb.group({
          unitId: new FormControl(null, Validators.required),
          type: new FormControl(null, Validators.required),
          name: new FormControl('', Validators.required),
          shares: new FormControl(null, Validators.max(100)),
          location: new FormControl(null),
          acquisitionDate: new FormControl(null),
          marketValue: new FormControl(null),
          acquisitionValue: new FormControl(null, Validators.required),
          notes: new FormControl(null),
        }),
      );
    } else {
      this.financialAssetsForm.set(
        this.fb.group({
          unitId: new FormControl(null, Validators.required),
          type: new FormControl(null, Validators.required),
          name: new FormControl('', Validators.required),
          acquisitionDate: new FormControl(null),
          location: new FormControl(null),
          marketValue: new FormControl(null),
          acquisitionValue: new FormControl(null),
          notes: new FormControl(null),
          provider: new FormControl(''),
        }),
      );
    }

    if (this.assetCategory() && this.selectedAssetType()) {
      this.financialAssetsForm().get('type').setValue(this.selectedAssetType().type);
    }

    this.financialAssetsForm()
      .valueChanges.pipe(untilDestroyed(this))
      .subscribe(() => {
        if (this.financialAssetsForm().dirty) {
          this.canSetToActive.emit(false);
        } else {
          this.canSetToActive.emit(true);
        }
      });
  }

  public transformFormToStandardFinancialAsset(): StandardFinancialAsset {
    return {
      unitId: this.financialAssetsForm().value.unitId.toString(),
      name: this.financialAssetsForm().value.name,
      marketValue: this.financialAssetsForm().value.marketValue
        ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.marketValue)
        : this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.acquisitionValue),
      acquisitionValue: this.financialAssetsForm().value.acquisitionValue
        ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.acquisitionValue)
        : null,
      acquisitionDate: this.financialAssetsForm().value.acquisitionDate,
      location: this.financialAssetsForm().value.location,
      notes: this.financialAssetsForm().value.notes,
    };
  }

  public transformFormToInstitutionalFinancialAsset(): InstitutionalFinancialAsset {
    const obj: InstitutionalFinancialAsset = {
      unitId: this.financialAssetsForm().value.unitId.toString(),
      name: this.financialAssetsForm().value.name,
      marketValue: this.financialAssetsForm().value.marketValue
        ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.marketValue)
        : null,
      notes: this.financialAssetsForm().value.notes,
      provider: this.financialAssetsForm().value.provider,
    };
    if (this.selectedAssetType()?.type === this.assetTypeEnum.INVESTMENT_ACCOUNT) {
      obj.acquisitionValue = this.financialAssetsForm().value.acquisitionValue
        ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.acquisitionValue)
        : null;
    }

    return obj;
  }

  public transformFormToRetirementProvisionFinancialAsset(): RetirementProvisionFinancialAsset {
    return {
      unitId: this.financialAssetsForm().value.unitId.toString(),
      name: this.financialAssetsForm().value.name,
      provider: this.financialAssetsForm().value.provider,
      acquisitionValue: this.financialAssetsForm().value.acquisitionValue
        ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.acquisitionValue)
        : null,
      marketValue: this.financialAssetsForm().value.marketValue
        ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.marketValue)
        : this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.acquisitionValue),
      acquisitionDate: this.financialAssetsForm().value.acquisitionDate,
      maturityBenefit: this.financialAssetsForm().value.maturityBenefit
        ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.maturityBenefit)
        : null,
      repurchaseValue: this.financialAssetsForm().value.repurchaseValue
        ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.repurchaseValue)
        : null,
      notes: this.financialAssetsForm().value.notes,
    };
  }

  public transformFormToRealEstateFinancialAsset(): RealEstateFinancialAsset {
    return {
      unitId: this.financialAssetsForm().value.unitId.toString(),
      name: this.financialAssetsForm().value.name,
      location: this.financialAssetsForm().value.location,
      marketValue: this.financialAssetsForm().value.marketValue
        ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.marketValue)
        : this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.acquisitionValue),
      acquisitionValue: this.financialAssetsForm().value.acquisitionValue
        ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.acquisitionValue)
        : null,
      originalMortgageAmount: this.financialAssetsForm().value.originalMortgageAmount
        ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.originalMortgageAmount)
        : null,
      currentLoanBalance: this.financialAssetsForm().value.currentLoanBalance
        ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.currentLoanBalance)
        : null,
      freeMortgageLien: this.financialAssetsForm().value.freeMortgageLien
        ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.freeMortgageLien)
        : null,
      acquisitionDate: this.financialAssetsForm().value.acquisitionDate,
      notes: this.financialAssetsForm().value.notes,
      numberOfResidentialUnits: this.financialAssetsForm().value.numberOfResidentialUnits
        ? this.languageService.transformNumberBasedOnLang(
            this.financialAssetsForm().value.numberOfResidentialUnits,
          )
        : null,
      yearOfConstruction: this.financialAssetsForm().value.yearOfConstruction
        ? this.languageService.transformNumberBasedOnLang(this.financialAssetsForm().value.yearOfConstruction)
        : null,
      surfaceArea: this.financialAssetsForm().value.surfaceArea
        ? this.languageService.transformNumberBasedOnLang(this.financialAssetsForm().value.surfaceArea)
        : null,
    };
  }

  public transformFormToCompanyFinancialAsset(): CompanyFinancialAsset {
    return {
      unitId: this.financialAssetsForm().value.unitId.toString(),
      name: this.financialAssetsForm().value.name,
      shares: this.financialAssetsForm().value.shares
        ? this.languageService.transformNumberBasedOnLang(this.financialAssetsForm().value.shares)
        : null,
      acquisitionValue: this.financialAssetsForm().value.acquisitionValue
        ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.acquisitionValue)
        : null,
      acquisitionDate: this.financialAssetsForm().value.acquisitionDate,
      marketValue: this.financialAssetsForm().value.marketValue
        ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.marketValue)
        : this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.acquisitionValue),
      location: this.financialAssetsForm().value.location,
      notes: this.financialAssetsForm().value.notes,
    };
  }

  public transformFormToCryptoCurrencyFinancialAsset(): CryptoCurrencyFinancialAsset {
    return {
      unitId: this.financialAssetsForm().value.unitId.toString(),
      name: this.financialAssetsForm().value.name,
      wallet: this.financialAssetsForm().value.wallet,
      acquisitionDate: this.financialAssetsForm().value.acquisitionDate,
      acquisitionValue: this.financialAssetsForm().value.acquisitionValue
        ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.acquisitionValue)
        : null,
      tokenAmount: this.financialAssetsForm().value.tokenAmount
        ? this.languageService.transformNumberBasedOnLang(this.financialAssetsForm().value.tokenAmount)
        : null,
      tokenValue: this.financialAssetsForm().value.tokenValue
        ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.tokenValue)
        : null,
      notes: this.financialAssetsForm().value.notes,
    };
  }

  public transformEditedAssetToFinancialAssetUpdateInput(): FinancialAssetUpdateInput {
    let asset: FinancialAssetUpdateInput;
    if (this.assetCategory() === AssetCategoryEnum.INSTITUTIONAL) {
      asset = {
        id: this.selectedAsset().id.toString(),
        name: this.financialAssetsForm().value.name,
        notes: this.financialAssetsForm().value.notes,
        marketValue: this.financialAssetsForm().value.marketValue
          ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.marketValue)
          : null,
        provider: this.financialAssetsForm().value.provider,
      } as InstitutionalFinancialAssetUpdateInput;

      if (this.selectedAssetType()?.type === this.assetTypeEnum.INVESTMENT_ACCOUNT) {
        asset.acquisitionValue = this.financialAssetsForm().value.acquisitionValue
          ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.acquisitionValue)
          : null;
      }
    } else if (this.assetCategory() === AssetCategoryEnum.REAL_ESTATE) {
      asset = {
        id: this.selectedAsset().id.toString(),
        name: this.financialAssetsForm().value.name,
        location: this.financialAssetsForm().value.location,
        marketValue: this.financialAssetsForm().value.marketValue
          ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.marketValue)
          : null,
        acquisitionValue: this.financialAssetsForm().value.acquisitionValue
          ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.acquisitionValue)
          : null,
        originalMortgageAmount: this.financialAssetsForm().value.originalMortgageAmount
          ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.originalMortgageAmount)
          : null,
        currentLoanBalance: this.financialAssetsForm().value.currentLoanBalance
          ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.currentLoanBalance)
          : null,
        freeMortgageLien: this.financialAssetsForm().value.freeMortgageLien
          ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.freeMortgageLien)
          : null,
        acquisitionDate: this.financialAssetsForm().value.acquisitionDate,
        notes: this.financialAssetsForm().value.notes,
        numberOfResidentialUnits: this.financialAssetsForm().value.numberOfResidentialUnits
          ? this.languageService.transformNumberBasedOnLang(
              this.financialAssetsForm().value.numberOfResidentialUnits,
            )
          : null,
        yearOfConstruction: this.financialAssetsForm().value.yearOfConstruction
          ? this.languageService.transformNumberBasedOnLang(
              this.financialAssetsForm().value.yearOfConstruction,
            )
          : null,
        surfaceArea: this.financialAssetsForm().value.surfaceArea
          ? this.languageService.transformNumberBasedOnLang(this.financialAssetsForm().value.surfaceArea)
          : null,
      } as RealEstateFinancialAssetUpdateInput;
    } else if (this.assetCategory() === AssetCategoryEnum.CRYPTO_CURRENCY) {
      asset = {
        id: this.selectedAsset().id.toString(),
        name: this.financialAssetsForm().value.name,
        wallet: this.financialAssetsForm().value.wallet,
        acquisitionDate: this.financialAssetsForm().value.acquisitionDate,
        acquisitionValue: this.financialAssetsForm().value.acquisitionValue
          ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.acquisitionValue)
          : null,
        tokenAmount: this.financialAssetsForm().value.tokenAmount
          ? this.languageService.transformNumberBasedOnLang(this.financialAssetsForm().value.tokenAmount)
          : null,
        tokenValue: this.financialAssetsForm().value.tokenValue
          ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.tokenValue)
          : null,
        notes: this.financialAssetsForm().value.notes,
      } as CryptoCurrencyFinancialAssetUpdateInput;
    } else if (this.assetCategory() === AssetCategoryEnum.RETIREMENT_PROVISION) {
      asset = {
        id: this.selectedAsset().id.toString(),
        name: this.financialAssetsForm().value.name,
        notes: this.financialAssetsForm().value.notes,
        provider: this.financialAssetsForm().value.provider,
        acquisitionValue: this.financialAssetsForm().value.acquisitionValue
          ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.acquisitionValue)
          : null,
        acquisitionDate: this.financialAssetsForm().value.acquisitionDate,
        maturityBenefit: this.financialAssetsForm().value.maturityBenefit
          ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.maturityBenefit)
          : null,
        repurchaseValue: this.financialAssetsForm().value.repurchaseValue
          ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.repurchaseValue)
          : null,
      } as RetirementProvisionFinancialAssetUpdateInput;
    } else if (this.assetCategory() === AssetCategoryEnum.PRIVATE_EQUITY) {
      asset = {
        id: this.selectedAsset().id.toString(),
        name: this.financialAssetsForm().value.name,
        notes: this.financialAssetsForm().value.notes,
        shares: this.financialAssetsForm().value.shares
          ? this.languageService.transformNumberBasedOnLang(this.financialAssetsForm().value.shares)
          : null,
        location: this.financialAssetsForm().value.location,
        acquisitionDate: this.financialAssetsForm().value.acquisitionDate,
        marketValue: this.financialAssetsForm().value.marketValue
          ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.marketValue)
          : null,
        acquisitionValue: this.financialAssetsForm().value.acquisitionValue
          ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.acquisitionValue)
          : null,
      } as CompanyFinancialAssetUpdateInput;
    } else {
      asset = {
        id: this.selectedAsset().id.toString(),
        name: this.financialAssetsForm().value.name,
        marketValue: this.financialAssetsForm().value.marketValue
          ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.marketValue)
          : null,
        acquisitionValue: this.financialAssetsForm().value.acquisitionValue
          ? this.languageService.cleanUpCurrencyValue(this.financialAssetsForm().value.acquisitionValue)
          : null,
        acquisitionDate: this.financialAssetsForm().value.acquisitionDate,
        location: this.financialAssetsForm().value.location,
        notes: this.financialAssetsForm().value.notes,
      } as StandardFinancialAssetUpdateInput;
    }
    return asset;
  }

  private setupFormWithSelectedAsset(): void {
    if (this.selectedAsset() !== null) {
      this.formSetup();
      this.financialAssetsForm().patchValue(this.selectedAsset());
      this.selectedAssetType.set(
        this.financialAssetTypes.find((type) => type.type === this.selectedAsset().type),
      );
      // Trigger change detection to ensure the view is updated to run the directive
      this.cdr.detectChanges();

      if (this.numberFormatterDirectives) {
        this.numberFormatterDirectives.forEach((directive) => {
          directive.transformAndSetValue();
        });
      }
      if (this.thousandSeparatorDirectives) {
        this.thousandSeparatorDirectives.forEach((directive) => {
          directive.transformValue();
        });
      }
      this.financialAssetsForm().get('type').setValue(this.selectedAsset().type);
      this.financialAssetsForm().markAsPristine();
      this.financialAssetsForm().markAsUntouched();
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
    reader.onload = () => {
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
    this.dialogRef.componentInstance.closeDialog.pipe(untilDestroyed(this)).subscribe(() => {
      this.clearProfilePicture();
      this.profilePictureChanged.set(false);
      this.dialogRef.close();
    });
    this.dialogRef.componentInstance.crop.pipe(untilDestroyed(this)).subscribe(({ event }) => {
      this.financialAssetsForm().markAsDirty();
      this.profilePictureChanged.set(true);
      this.profilePictureUrl.set(this.sanitizer.bypassSecurityTrustUrl(event.objectUrl));
      this.profilePicture = event.blob;
      this.dialogRef.close();
    });
  }

  public deleteImage() {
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
            this.financialAssetsForm().markAsDirty();
          }
        });
    }
  }

  public onAcquisitionValueChange(): void {
    if (this.createAssetMode()) {
      if (
        this.selectedAssetType()?.type !== FinancialAssetTypeEnum.RETIREMENT_PROVISION &&
        (this.financialAssetsForm().get('marketValue').value === '' ||
          this.financialAssetsForm().get('marketValue').value === null)
      ) {
        const newValue = this.financialAssetsForm().get('acquisitionValue').value;
        this.financialAssetsForm().get('marketValue').patchValue(newValue);
        this.numberFormatterDirectives.forEach((directive) => {
          if (directive.getAttachedFormName() === 'marketValue') {
            directive.transformAndSetValue();
          }
        });
      } else if (
        this.selectedAssetType()?.type === FinancialAssetTypeEnum.RETIREMENT_PROVISION &&
        (this.financialAssetsForm().get('maturityBenefit').value === '' ||
          this.financialAssetsForm().get('maturityBenefit').value === null)
      ) {
        const newValue = this.financialAssetsForm().get('acquisitionValue').value;
        this.financialAssetsForm().get('maturityBenefit').patchValue(newValue);
        this.numberFormatterDirectives.forEach((directive) => {
          if (directive.getAttachedFormName() === 'maturityBenefit') {
            directive.transformAndSetValue();
          }
        });
      }
    }
  }

  checkFormNameValidity() {
    const nameControl = this.financialAssetsForm().get('name');

    if (nameControl.dirty) {
      const assetName = nameControl.value;
      // if form is edit and name is changed
      const isNameChanged = this.selectedAsset() && assetName !== this.selectedAsset()?.name;

      if (isNameChanged || !this.selectedAsset()) {
        this.financialAssetQuery.assetNameUnique(assetName).subscribe((isNameUnique) => {
          if (!isNameUnique) {
            nameControl.setErrors({ nameExists: true });
          }
        });
      }
    }
  }
}
