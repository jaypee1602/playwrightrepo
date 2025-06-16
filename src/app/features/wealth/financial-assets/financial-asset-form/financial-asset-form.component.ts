import { CommonModule } from '@angular/common';
import {
  Component,
  computed,
  ElementRef,
  input,
  OnChanges,
  output,
  signal,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FinancialAssetType } from '@app/shared/models';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import {
  TealUIButtonComponent,
  TealUIDateInputComponent,
  TealUIIconComponent,
  TealUIImageInputComponent,
  TealUIInputComponent,
  TealUIListComponent,
  TealUIModalService,
  TealUISelectComponent,
} from '@teal-ui';
import { filesize } from 'filesize';
import createFormFromZod from 'projects/teal-ui/src/lib/utils/forms/zod-to-formgroup.utils';
import { Subscription } from 'rxjs';
import {
  FinancialAssetDocument,
  FinancialAssetItem,
  FinancialAssetsFormFields,
} from '../financial-assets.interface';
import {
  AssetNameCheckFunction,
  financialAssetsFormConfig,
  FinancialAssetsFormTypeConfig,
} from '../financial-asset-form.config';
import { IconMap } from '../icon-map';

@UntilDestroy()
@Component({
  selector: 'do-financial-assets-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TranslateModule,
    TealUIButtonComponent,
    TealUIInputComponent,
    TealUIDateInputComponent,
    TealUIListComponent,
    TealUIImageInputComponent,
    TealUISelectComponent,
    TealUIIconComponent,
  ],
  templateUrl: './financial-asset-form.component.html',
})
export class FinancialAssetFormComponent implements OnChanges {
  @ViewChild('fileInput') fileInput: ElementRef<HTMLInputElement>;

  deleteDocument = output<number>();
  selectDocument = output<number>();

  archive = output();

  canSubmit = output<boolean>();

  syncAcquisitionAndMarketValue = input<boolean>(false);

  submitting = input<boolean>(false);
  asset = input.required<FinancialAssetItem | null>();
  units = input.required<{ value: number; text: string }[]>();
  checkAssetName = input.required<AssetNameCheckFunction>();

  icon = computed(() => (this.asset()?.type ? (IconMap[this.asset()?.type] ?? 'monoFog') : 'monoFog'));
  title = computed(() =>
    this.asset()?.type ? `financialAssets.types.${this.asset().type}` : 'financialAssets.finAsset',
  );
  errors = signal<Partial<Record<FinancialAssetsFormFields, string | null>>>({});

  showDangerZone = computed(() => {
    const asset = this.asset();
    return asset && asset.id !== undefined;
  });

  // uploading = signal<{ [key: string]: number }>({});

  form: FormGroup;
  formChangedSubcription: Subscription | null = null;

  constructor(
    private readonly fb: FormBuilder,
    private readonly translate: TranslateService,
    private readonly modalService: TealUIModalService,
  ) {}

  public ngOnChanges(changes: SimpleChanges): void {
    if (changes.asset) {
      this.generateForm();
    }
  }

  zConfig(type: FinancialAssetType) {
    if (!type) return null;
    const checkAssetName = this.checkAssetName();
    return type ? financialAssetsFormConfig(type, checkAssetName) : null;
  }

  getError(controlName: keyof FinancialAssetsFormFields): boolean {
    const errors = this.errors();
    if (!errors) return false;
    return errors[controlName as keyof FinancialAssetsFormFields];
  }

  getLabel(controlName: keyof FinancialAssetsFormFields) {
    const label = this.zConfig(this.asset()?.type)?.shape[controlName as keyof FinancialAssetsFormTypeConfig]
      ?._def.description;
    return label ? this.translate.instant(label) : controlName;
  }

  hasControl(controlName: keyof FinancialAssetsFormFields) {
    return this.form.get(controlName as string) !== null;
  }

  isRequired(controlName: keyof FinancialAssetsFormFields) {
    const control = this.form.get(controlName as string);
    if (!control) return false;
    return control.hasValidator(Validators.required);
  }

  generateForm() {
    if (this.formChangedSubcription) this.formChangedSubcription.unsubscribe();

    this.form = createFormFromZod(this.fb, this.zConfig(this.asset()?.type), {
      documents_upload: [null, []],
      profile_Picture_upload: [null, []],
    });

    this.formChangedSubcription = this.form.valueChanges.subscribe(() => this.checkForm());

    if (this.asset()) {
      this.form.patchValue({
        ...this.asset(),
        documents: this.asset()?.documents?.edges.map((doc) => doc.node) ?? [],
      });
    }
  }

  validateForm() {
    return this.zConfig(this.asset()?.type)
      .parseAsync(this.form.value)
      .then(() => [])
      .catch(({ errors }) => errors);
  }

  doSyncAcquisitionAndMarketValue() {
    if (this.form.get('acquisitionValue')?.value) {
      this.form.patchValue(
        {
          marketValue: this.form.get('acquisitionValue')?.value,
        },
        {
          emitEvent: false,
        },
      );
    }
  }

  doSyncFreeMortgageLien() {
    if (
      this.form.get('originalMortgageAmount')?.value !== null &&
      this.form.get('currentLoanBalance')?.value !== null
    ) {
      this.form.patchValue(
        {
          freeMortgageLien:
            (this.form.get('originalMortgageAmount')?.value ?? 0) -
            (this.form.get('currentLoanBalance')?.value ?? 0),
        },
        {
          emitEvent: false,
        },
      );
    }
  }

  async checkForm() {
    if (this.syncAcquisitionAndMarketValue()) {
      this.doSyncAcquisitionAndMarketValue();
    }

    this.doSyncFreeMortgageLien();

    const dirty = this.form.dirty;
    const errors = await this.validateForm();

    const errorMap = errors.reduce(
      (acc, error) => {
        const field = error.path[0] as keyof FinancialAssetsFormFields;
        const translationKey =
          error.code === 'custom' ? `form.errors.${error.message}` : `form.errors.${error.code}`;

        acc[field] = this.translate.instant(translationKey, {
          field: this.getLabel(field),
        });

        return acc;
      },
      {} as Partial<Record<FinancialAssetsFormFields, string | null>>,
    );

    this.errors.set(errorMap);

    this.canSubmit.emit(dirty && errors.length === 0);
  }

  get value(): object {
    return this.form.value;
  }

  addDocuments(files: FileList) {
    const documents = this.form.get('documents_upload');
    if (!documents) return;

    const currentDocuments = documents.value ?? [];
    const newDocuments = Array.from(files);
    documents.setValue([...currentDocuments, ...newDocuments]);
    documents.markAsTouched();
    documents.markAsDirty();

    this.checkForm();
  }

  selectUploadDocument() {
    if (this.fileInput?.nativeElement) {
      this.fileInput.nativeElement.click();
    }
  }

  onUploadFileChange(event: InputEvent) {
    const target = event.target as HTMLInputElement;
    if (target.files) {
      this.addDocuments(target.files);
      target.value = '';
    }
  }

  protected documentDeleted(doc) {
    const _upload = (this.form.get('documents_upload')?.value ?? []) as File[];

    const isUpload = _upload.find((d) => d.name === doc.key);

    if (isUpload) {
      const newUpload = _upload.filter((d) => d.name !== doc.key);
      this.form.get('documents_upload')?.setValue(newUpload);
      return;
    }

    this.deleteDocument.emit(doc.key);
  }

  protected documentSelected(doc) {
    this.selectDocument.emit(doc.key);
  }

  protected get documents() {
    const docs = [];

    const _documents = (this.form.get('documents')?.value ?? []) as FinancialAssetDocument[];
    const _upload = (this.form.get('documents_upload')?.value ?? []) as File[];

    for (const doc of _documents) {
      docs.push({
        key: doc.id,
        label: doc.fileMeta.name,
        description: '',
        icon: 'monoDocument',
        disabled: false,
        canDelete: false,
      });
    }

    for (const doc of _upload) {
      const key = doc.name.replaceAll('[^a-zA-Z-_.]+', '');
      docs.push({
        key,
        label: doc.name,
        description: filesize(doc.size, { standard: 'jedec' }),
        icon: 'monoDocumentAdd',
        disabled: false,
        canDelete: true,
        progress: this.submitting() ? 0 : undefined,
      });
    }

    return docs;
  }

  onUploadProfilePictureChange(file: File | null) {
    const isDelete = file === null && !!this.asset().imageUrl;
    const _pp = this.form.get('profile_Picture_upload');

    _pp.setValue(isDelete ? 'delete' : file);
    this.checkForm();
  }

  isUploading(): boolean {
    return this.submitting();
  }

  archiveAsset() {
    this.modalService
      .open(FinancialAssetArchiveModalComponent, {
        title: this.translate.instant('financialAssets.archiveModal.title'),
        closeLabel: this.translate.instant('actions.cancel'),
        submitLabel: this.translate.instant('actions.archive'),
        size: 'sm',
        disableClose: false,
        color: 'danger',
      })
      .then((result) => {
        if (result) {
          this.archive.emit();
        }
      });
  }

  profilePictureUrl = computed(() => {
    return this.asset().imageUrl;
  });
}

@UntilDestroy()
@Component({
  selector: 'do-financial-asset-archive-modal',
  standalone: true,
  imports: [TranslateModule],
  template: ` <p translate>financialAssets.archiveModal.text</p> `,
})
class FinancialAssetArchiveModalComponent {
  canSubmit = true;

  submit() {
    return true;
  }
}
