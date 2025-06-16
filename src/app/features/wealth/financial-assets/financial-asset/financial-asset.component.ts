import { CommonModule } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Router } from '@angular/router';
import { FinancialAssetType } from '@app/shared/models';
import { SharedModule } from '@app/shared/shared.module';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import {
  TealUIButtonComponent,
  TealUIImageInputComponent,
  TealUIListComponent,
  TealUISpinnerComponent,
} from '@teal-ui';
import { BehaviorSubject } from 'rxjs';
import { financialAssetsFormConfig, FinancialAssetsFormTypeConfig } from '../financial-asset-form.config';
import { FinancialAssetItem, FinancialAssetsFormFields } from '../financial-assets.interface';

@UntilDestroy()
@Component({
  selector: 'do-financial-asset',
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    TealUIButtonComponent,
    TealUISpinnerComponent,
    TealUIImageInputComponent,
    TealUIListComponent,
    SharedModule,
  ],
  host: {
    class: 'tw-space-y-8',
  },
  templateUrl: './financial-asset.component.html',
})
export class FinancialAssetComponent {
  asset = input.required<FinancialAssetItem | null>();
  units = input.required<{ value: number; text: string }[]>();

  canSubmit = new BehaviorSubject<boolean>(false);
  canEdit = new BehaviorSubject<boolean>(false);

  zConfig = computed(() => {
    const type: FinancialAssetType = this.asset()?.type;
    if (!type) return null;
    return type ? financialAssetsFormConfig(type, () => Promise.resolve(true)) : null;
  });

  constructor(
    private readonly translate: TranslateService,
    private readonly router: Router,
  ) {}

  protected image = computed(() => {
    const hasImage = !!this.asset().imageUrl && this.asset().imageUrl.length > 0;
    return hasImage ? this.asset().imageUrl : 'assets/images/financial-assets/IMG_PLACEHOLDER.svg';
  });

  protected hasValue(field: keyof FinancialAssetItem): boolean {
    return !!this.asset() && !!this.asset()[field];
  }

  protected getValue(field: keyof FinancialAssetItem): string {
    return this.hasValue(field) ? this.asset()[field].toString() : '';
  }

  getLabel(controlName: keyof FinancialAssetsFormFields) {
    const label = this.zConfig()?.shape[controlName as keyof FinancialAssetsFormTypeConfig]?._def.description;
    return label
      ? this.translate.instant(label)
      : this.translate.instant(`financialAssets.${controlName.toString()}`);
  }

  protected get documents() {
    const docs = [];

    const _documents = this.asset()?.documents.edges.map(({ node }) => node) ?? [];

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

    return docs;
  }

  documentSelected(doc) {
    this.router.navigate(['documents', 'all_categories'], {
      state: { referer: this.router.url },
      queryParams: {
        financialAssetId: this.asset().id,
        documentId: doc.id,
      },
    });
  }
}
