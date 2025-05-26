import { CommonModule } from "@angular/common";
import { Component, ElementRef, input, output, signal, SimpleChanges, ViewChild } from "@angular/core";
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms";
import { UntilDestroy } from "@ngneat/until-destroy";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { TealUIButtonComponent, TealUIDateInputComponent, TealUIImageInputComponent, TealUIInputComponent, TealUIListComponent, TealUISelectComponent } from "@teal-ui";
import { filesize } from "filesize";
import createFormFromZod from "projects/teal-ui/src/lib/utils/forms/zod-to-formgroup.utils";
import { Subscription } from "rxjs";
import { z } from "zod";
import { FinancialAssetDocument, FinancialAssetItem, FinancialAssetsFormFields } from "../financial-assets.interface";
import { AssetNameCheckFunction, financialAssetsFormConfig, FinancialAssetsFormTypeConfig } from "./financial-asset-form.config";
import { FinancialAssetType } from "@app/shared/models";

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
    ],
    template: `
        @if(form) {
            <form [formGroup]="form" class="tw-flex tw-flex-col tw-items-stretch tw-w-full tw-gap-y-4">

                <p class="tw-m-0 tw-text-color-primary-teal-900 tw-text-base tw-font-mediumtw-leading-normal">
                    <span translate>financialAssets.finAsset</span>
                </p>

                <div class="tw-pb-2 tw-gap-y-2 tw-flex tw-flex-col tw-items-stretch tw-w-full tw-border-solid tw-border-teal-grey-300 tw-border-t-0 tw-border-b tw-border-x-0 last:tw-border-b-0 empty:tw-hidden">

                    @if(hasControl('name')) {
                        <tealui-input
                            type="text"
                            formControlName="name"
                            [required]="isRequired('name')"
                            [label]="getLabel('name')"
                            [error]="getError('name')"
                            [disabled]="submitting()"
                        />
                    }

                    @if(hasControl('location')) {
                        <tealui-input
                            type="text"
                            formControlName="location"
                            [required]="isRequired('location')"
                            [label]="getLabel('location')"
                            [error]="getError('location')"
                            [disabled]="submitting()"
                        />
                    }
                        
                    @if(hasControl('unitId')) {
                        <tealui-select
                            class="tw-bg-white"
                            formControlName="unitId"
                            name="unitId"
                            searchable="true"
                            clearable="false"
                            [options]="units()"
                            [required]="isRequired('unitId')"
                            [label]="getLabel('unitId')"
                            [error]="getError('unitId')"
                            [disabled]="submitting()"
                        />
                    }

                </div>

                <p class="tw-m-0 tw-text-color-primary-teal-900 tw-text-base tw-font-mediumtw-leading-normal">
                    <span translate>financialAssets.assetDetails</span>
                </p>

                <div class="tw-pb-2 tw-gap-y-2 tw-flex tw-flex-col tw-items-stretch tw-w-full tw-border-solid tw-border-teal-grey-300 tw-border-t-0 tw-border-b tw-border-x-0 last:tw-border-b-0 empty:tw-hidden">

                    @if(hasControl('acquisitionValue')) {
                        <tealui-input
                            type="number"
                            trailing="€"
                            formControlName="acquisitionValue"
                            [required]="isRequired('acquisitionValue')"
                            [label]="getLabel('acquisitionValue')"
                            [error]="getError('acquisitionValue')"
                            [disabled]="submitting()"
                        />
                    }

                    @if(hasControl('marketValue')) {
                        <tealui-input
                            type="number"
                            trailing="€"
                            formControlName="marketValue"
                            [required]="isRequired('marketValue')"
                            [label]="getLabel('marketValue')"
                            [error]="getError('marketValue')"
                            [disabled]="submitting()"
                        />
                    }

                    @if(hasControl('acquisitionDate')) {
                        <tealui-date-input
                            formControlName="acquisitionDate"
                            [required]="isRequired('acquisitionDate')"
                            [label]="getLabel('acquisitionDate')"
                            [error]="getError('acquisitionDate')"
                            [disabled]="submitting()"
                        />
                    }

                    @if(hasControl('wallet')) {
                        <tealui-input
                            type="text"
                            formControlName="wallet"
                            [required]="isRequired('wallet')"
                            [label]="getLabel('wallet')"
                            [error]="getError('wallet')"
                            [disabled]="submitting()"
                        />
                    }

                    @if(hasControl('tokenValue')) {
                        <tealui-input
                            type="number"
                            trailing="€"
                            formControlName="tokenValue"
                            [required]="isRequired('tokenValue')"
                            [label]="getLabel('tokenValue')"
                            [error]="getError('tokenValue')"
                            [disabled]="submitting()"
                        />
                    }

                    @if(hasControl('tokenAmount')) {
                        <tealui-input
                            type="number"
                            formControlName="tokenAmount"
                            [required]="isRequired('tokenAmount')"
                            [label]="getLabel('tokenAmount')"
                            [error]="getError('tokenAmount')"
                            [disabled]="submitting()"
                        />
                    }

                    @if(hasControl('maturityBenefit')) {
                        <tealui-input
                            type="number"
                            formControlName="maturityBenefit"
                            [required]="isRequired('maturityBenefit')"
                            [label]="getLabel('maturityBenefit')"
                            [error]="getError('maturityBenefit')"
                            [disabled]="submitting()"
                        />
                    }

                    @if(hasControl('repurchaseValue')) {
                        <tealui-input
                            type="number"
                            trailing="€"
                            formControlName="repurchaseValue"
                            [required]="isRequired('repurchaseValue')"
                            [label]="getLabel('repurchaseValue')"
                            [error]="getError('repurchaseValue')"
                            [disabled]="submitting()"
                        />
                    }

                    @if(hasControl('yearOfConstruction')) {
                        <tealui-input
                            type="number"
                            formControlName="yearOfConstruction"
                            [required]="isRequired('yearOfConstruction')"
                            [label]="getLabel('yearOfConstruction')"
                            [error]="getError('yearOfConstruction')"
                            [disabled]="submitting()"
                        />
                    }

                    @if(hasControl('surfaceArea')) {
                        <tealui-input
                            type="number"
                            trailing="m²"
                            formControlName="surfaceArea"
                            [required]="isRequired('surfaceArea')"
                            [label]="getLabel('surfaceArea')"
                            [error]="getError('surfaceArea')"
                            [disabled]="submitting()"
                        />
                    }

                    @if(hasControl('numberOfResidentialUnits')) {
                        <tealui-input
                            type="number"
                            formControlName="numberOfResidentialUnits"
                            [required]="isRequired('numberOfResidentialUnits')"
                            [label]="getLabel('numberOfResidentialUnits')"
                            [error]="getError('numberOfResidentialUnits')"
                            [disabled]="submitting()"
                        />
                    }

                    @if(hasControl('provider')) {
                        <tealui-input
                            type="text"
                            formControlName="provider"
                            [required]="isRequired('provider')"
                            [label]="getLabel('provider')"
                            [error]="getError('provider')"
                            [disabled]="submitting()"
                        />
                    }

                    @if(hasControl('shares')) {
                        <tealui-input
                            type="number"
                            formControlName="shares"
                            [required]="isRequired('shares')"
                            [label]="getLabel('shares')"
                            [error]="getError('shares')"
                            [disabled]="submitting()"
                        />
                    }

                    @if(hasControl('originalMortgageAmount')) {
                        <tealui-input
                            type="number"
                            formControlName="originalMortgageAmount"
                            [required]="isRequired('originalMortgageAmount')"
                            [label]="getLabel('originalMortgageAmount')"
                            [error]="getError('originalMortgageAmount')"
                            [disabled]="submitting()"
                        />
                    }

                    @if(hasControl('currentLoanBalance')) {
                        <tealui-input
                            type="number"
                            formControlName="currentLoanBalance"
                            [required]="isRequired('currentLoanBalance')"
                            [label]="getLabel('currentLoanBalance')"
                            [error]="getError('currentLoanBalance')"
                            [disabled]="submitting()"
                        />
                    }

                    @if(hasControl('freeMortgageLien')) {
                        <tealui-input
                            type="number"
                            formControlName="freeMortgageLien"
                            [required]="isRequired('freeMortgageLien')"
                            [label]="getLabel('freeMortgageLien')"
                            [error]="getError('freeMortgageLien')"
                            [disabled]="submitting()"
                        />
                    }
                
                </div>

                <div class="tw-pb-2 tw-gap-y-2 tw-flex tw-flex-col tw-items-stretch tw-w-full tw-border-solid tw-border-teal-grey-300 tw-border-t-0 tw-border-b tw-border-x-0 last:tw-border-b-0 empty:tw-hidden">

                    @if(hasControl('notes')) {
                        <tealui-input
                            type="text"
                            formControlName="notes"
                            [multiline]="true"
                            [required]="isRequired('notes')"
                            [label]="getLabel('notes')"
                            [error]="getError('notes')"
                            [disabled]="submitting()"
                        />
                    }
                    
                </div>

                @if(hasControl('documents')) {
                    <div class="tw-pb-4 tw-gap-y-4 tw-grid tw-w-full tw-border-solid tw-border-teal-grey-300 tw-border-t-0 tw-border-b tw-border-x-0 last:tw-border-b-0 empty:tw-hidden">
                        <p class="tw-m-0 tw-text-color-primary-teal-900 tw-text-base tw-font-mediumtw-leading-normal">
                            <span translate>financialAssets.documents.documents</span>
                        </p>

                        <tealui-list
                            class=""
                            [loading]="false"
                            [items]="documents"
                            [emptyText]="'financialAssets.documents.empty' | translate"
                            [emptyDescription]="'financialAssets.documents.empty_description' | translate"
                            (itemDeleted)="documentDeleted($event)"
                            (itemSelected)="documentSelected($event)"
                            [disabled]="submitting()"
                        />

                        <input 
                            #fileInput
                            type="file"  
                            class="tw-hidden"
                            [multiple]="true"
                            [maxLength]="10"
                            accept="image/bmp, image/jpeg, image/png, image/tiff, .pdf"
                            (change)="onUploadFileChange($event)"
                            [disabled]="submitting()"
                        />

                        <tealui-button
                            class="tw-justify-self-end"
                            color="secondary"
                            icon="monoAdd"
                            (click)="selectUploadDocument()"
                            [disabled]="submitting()"
                        >
                            <span translate>financialAssets.documents.add</span>
                        </tealui-button>

                    </div>
                }

                @if(hasControl('profilePicture')) {
                    <p class="tw-m-0 tw-text-color-primary-teal-900 tw-text-base tw-font-mediumtw-leading-normal">
                        <span translate>financialAssets.profile_picture.profile_picture</span>
                    </p>

                    <div class="tw-flex tw-flex-col tw-items-stretch tw-w-full tw-border-solid tw-border-teal-grey-300 tw-border-t-0 tw-border-x-0 last:tw-border-b-0 empty:tw-hidden">

                            <tealui-image-input 
                                formControlName="profilePicture"
                                [clearable]="true"
                                [clear]="'financialAssets.profile_picture.clear' | translate"
                                [error]="getError('profilePicture')"
                                [placeholder]="'financialAssets.profile_picture.placeholder' | translate"
                                [progress]="isUploading(profilePicture)"
                                (changed)="onUploadProfilePictureChange($event)"
                                [disabled]="submitting()"
                            />

                    </div>
                }

            </form>
        }
    `,
})
export class FinancialAssetFormComponent {

    @ViewChild('fileInput') fileInput: ElementRef<HTMLInputElement>;

    deleteDocument = output<number>();
    selectDocument = output<number>();

    canSubmit = output<boolean>();

    submitting = input<boolean>(false);
    asset = input.required<FinancialAssetItem | null>();
    units = input.required<{ value: number; text: string }[]>();
    checkAssetName = input.required<AssetNameCheckFunction>();

    errors = signal<{
        [key in FinancialAssetsFormFields]?: string | null;
    }>({});

    // uploading = signal<{ [key: string]: number }>({});

    form: FormGroup;
    formChangedSubcription: Subscription | null = null;

    constructor(
        private fb: FormBuilder,
        private translate: TranslateService
    ) { }

    public ngOnChanges(changes: SimpleChanges): void {
        if (changes.asset) {
            this.generateForm();
        }
    }

    get zConfig() {
        const type: FinancialAssetType = this.asset()?.type;
        const checkAssetName = this.checkAssetName();
        if (!type) return null;
        return type ? z.object(financialAssetsFormConfig(type, checkAssetName)) : null;
    }

    getError(controlName: keyof FinancialAssetsFormFields): boolean {
        const errors = this.errors();
        if (!errors) return false;
        return errors[controlName as keyof FinancialAssetsFormFields];
    }

    getLabel(controlName: keyof FinancialAssetsFormFields) {
        const label = this.zConfig?.shape[controlName as keyof FinancialAssetsFormTypeConfig]?._def.description;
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

        this.form = createFormFromZod(this.fb, this.zConfig, {
            "documents_upload": [null, []],
            "profile_Picture_upload": [null, []],
        });

        this.formChangedSubcription = this.form.valueChanges.subscribe(() => this.checkForm());

        if (this.asset()) {
            this.form.patchValue(this.asset());
        }
    }

    async checkForm() {
        const dirty = this.form.dirty;

        const errors = await this.zConfig.parseAsync(this.form.value)
            .then(() => [])
            .catch(({ errors }) => errors);

        const errorMap = errors.reduce((acc, error) => {
            const field = error.path[0] as FinancialAssetsFormFields;
            acc[field] = this.translate.instant(error.message);
            return acc;
        }, {} as { [key in FinancialAssetsFormFields]?: string | null });

        this.errors.set(errorMap);

        this.canSubmit.emit(dirty && errors.length === 0);
    }

    get value(): Object {
        return this.form.value;
    }

    addDocuments(files: FileList) {
        const documents = this.form.get('documents_upload');
        if (!documents) return;

        const currentDocuments = documents.value || [];
        const newDocuments = Array.from(files);
        documents.setValue([...currentDocuments, ...newDocuments]);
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

        this.deleteDocument.emit(doc.key)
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
                canDelete: true,
            });
        }

        for (const doc of _upload) {
            const key = doc.name.replaceAll("[^a-zA-Z-_\.]+", "");
            docs.push({
                key,
                label: doc.name,
                description: filesize(doc.size, { standard: "jedec" }),
                icon: 'monoDocumentAdd',
                disabled: false,
                canDelete: true,
                progress: this.submitting() ? 0 : undefined,
            });
        }

        return docs;
    }

    onUploadProfilePictureChange(file: File | null) {
        const _pp = this.form.get('profile_Picture_upload');
        _pp.setValue(file);
        this.checkForm();
    }

    isUploading(key: string): boolean {
        return this.submitting();
    }

}
