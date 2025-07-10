import { CommonModule } from '@angular/common';
import { Component, computed, signal, ViewChild } from '@angular/core';
import { Categories, FinancialAssetTypeEnum } from '@app/shared/models';
import { RefObjectService } from '@app/shared/services/local';
import { UploadService } from '@app/shared/services/local/upload.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { TealUIButtonComponent } from '@teal-ui';
import { chain } from 'lodash';
import {
  BehaviorSubject,
  combineLatest,
  distinctUntilChanged,
  firstValueFrom,
  lastValueFrom,
  map,
} from 'rxjs';
import { FinancialAssetFormComponent } from '../financial-asset-form/financial-asset-form.component';
import { FinancialAssetCreateItem } from '../financial-assets.interface';
import { FinancialAssetsService } from '../financial-assets.service';
import { IconMap } from '../icon-map';
import { financialAssetsFormConfig } from '../financial-asset-form.config';

@UntilDestroy()
@Component({
  selector: 'do-financial-asset-add',
  standalone: true,
  imports: [CommonModule, TranslateModule, TealUIButtonComponent, FinancialAssetFormComponent],
  templateUrl: './financial-asset-add.component.html',
})
export class FinancialAssetAddModalComponent {
  @ViewChild('form') form: FinancialAssetFormComponent;

  canSubmit = new BehaviorSubject<boolean>(false);

  submitting = signal(false);

  constructor(
    private readonly translateService: TranslateService,
    private readonly service: FinancialAssetsService,
    private readonly refObjectService: RefObjectService,
    private readonly uploadService: UploadService,
  ) {}

  units$ = this.refObjectService.refObjects$.pipe(
    untilDestroyed(this),
    distinctUntilChanged(),
    map((refObjects) =>
      refObjects.map((refObject) => ({
        value: refObject.id,
        text: refObject.name ?? `${refObject.firstName} ${refObject.lastName}`,
      })),
    ),
  );

  types = Object.values(FinancialAssetTypeEnum).map((type) => ({
    value: type,
    icon: IconMap[type] ?? 'monoFog',
    label: this.translateService.instant(`financialAssets.types.${type}`),
  }));

  type = signal<FinancialAssetTypeEnum>(null);

  setType(type: FinancialAssetTypeEnum): void {
    this.type.set(type);
  }

  asset = computed(() => {
    return {
      type: this.type(),
    };
  });

  canSubmitChanged(value: boolean) {
    this.canSubmit.next(value);
  }

  get data() {
    return this.form.value;
  }

  async submit() {
    this.submitting.set(true);

    const value = (await financialAssetsFormConfig(
      this.asset()?.type,
      this.checkAssetName.bind(this),
    ).parseAsync(this.form.value)) as FinancialAssetCreateItem;

    const documents_upload = value.documents_upload ?? [];
    const profile_Picture_upload = value.profile_Picture_upload;

    const sanitizedData = chain(value)
      .omit(['id', 'type', 'documents', 'profilePicture', 'documents_upload', 'profile_Picture_upload'])
      .omitBy((value) => value === null)
      .value();

    const id = await firstValueFrom(this.service.createItem(value.type, sanitizedData));

    if (!id) {
      return false;
    }

    // Handle documents upload
    if (documents_upload.length > 0) {
      const uploads = this.uploadService.uploadFiles({
        skipRedirect: true,
        files: documents_upload,
        infoUnitCreateDTO: {
          financialAssetId: id,
          attachToFinancialAsset: true,
          refObjectId: Number(sanitizedData.unitId),
          category: Categories.IMPORTANT_DOCUMENT,
        },
      });

      const combined = combineLatest(uploads);

      await lastValueFrom(combined);
    }

    // Handle profile picture upload
    if (profile_Picture_upload) {
      await lastValueFrom(this.service.uploadProfilePicture(id, profile_Picture_upload));
    }

    this.submitting.set(false);

    return true;
  }

  /**
   * Check if the asset name is valid using backend validation
   * @param name {string} - The name of the asset
   * @returns {Promise<boolean>} - True if the name is valid, false otherwise
   */
  checkAssetName(name: string): Promise<boolean> {
    return firstValueFrom(this.service.checkAssetName(name));
  }
}
