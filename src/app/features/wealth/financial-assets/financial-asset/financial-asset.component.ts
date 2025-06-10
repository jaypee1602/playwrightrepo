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
import {
  financialAssetsFormConfig,
  FinancialAssetsFormTypeConfig,
} from '../financial-asset-form/financial-asset-form.config';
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
  template: `
    <tealui-image-input [value]="image()" [readonly]="true" [ghost]="true" />
    <div class="tw-grid tw-grid-cols-2 tw-gap-4 tw-pb-2">
      @if (hasValue('name')) {
        <div class="">
          <p class="tw-m-0 tw-p-0 tw-text-teal-grey-800 tw-text-xs tw-font-medium tw-leading-none">
            {{ getLabel('name') }}
          </p>
          <p class="tw-m-0 tw-p-0 tw-text-teal-900 tw-text-sm tw-font-normal tw-leading-tight">
            {{ getValue('name') }}
          </p>
        </div>
      }

      @if (hasValue('location')) {
        <div class="">
          <p class="tw-m-0 tw-p-0 tw-text-teal-grey-800 tw-text-xs tw-font-medium tw-leading-none">
            {{ getLabel('location') }}
          </p>
          <p class="tw-m-0 tw-p-0 tw-text-teal-900 tw-text-sm tw-font-normal tw-leading-tight">
            {{ getValue('location') }}
          </p>
        </div>
      }

      @if (hasValue('unitId')) {
        <div class="">
          <p class="tw-m-0 tw-p-0 tw-text-teal-grey-800 tw-text-xs tw-font-medium tw-leading-none">
            {{ getLabel('unitId') }}
          </p>
          <p class="tw-m-0 tw-p-0 tw-text-teal-900 tw-text-sm tw-font-normal tw-leading-tight">
            {{ getValue('unitId') | refObjectName }}
          </p>
        </div>
      }

      @if (hasValue('acquisitionValue')) {
        <div class="">
          <p class="tw-m-0 tw-p-0 tw-text-teal-grey-800 tw-text-xs tw-font-medium tw-leading-none">
            {{ getLabel('acquisitionValue') }}
          </p>
          <p class="tw-m-0 tw-p-0 tw-text-teal-900 tw-text-sm tw-font-normal tw-leading-tight">
            {{ getValue('acquisitionValue') | localizedCurrency }}
          </p>
        </div>
      }

      @if (hasValue('marketValue')) {
        <div class="">
          <p class="tw-m-0 tw-p-0 tw-text-teal-grey-800 tw-text-xs tw-font-medium tw-leading-none">
            {{ getLabel('marketValue') }}
          </p>
          <p class="tw-m-0 tw-p-0 tw-text-teal-900 tw-text-sm tw-font-normal tw-leading-tight">
            {{ getValue('marketValue') | localizedCurrency }}
          </p>
        </div>
      }

      @if (hasValue('acquisitionDate')) {
        <div class="">
          <p class="tw-m-0 tw-p-0 tw-text-teal-grey-800 tw-text-xs tw-font-medium tw-leading-none">
            {{ getLabel('acquisitionDate') }}
          </p>
          <p class="tw-m-0 tw-p-0 tw-text-teal-900 tw-text-sm tw-font-normal tw-leading-tight">
            {{ getValue('acquisitionDate') | localizedDate }}
          </p>
        </div>
      }

      @if (hasValue('notes')) {
        <div class="">
          <p class="tw-m-0 tw-p-0 tw-text-teal-grey-800 tw-text-xs tw-font-medium tw-leading-none">
            {{ getLabel('notes') }}
          </p>
          <p class="tw-m-0 tw-p-0 tw-text-teal-900 tw-text-sm tw-font-normal tw-leading-tight">
            {{ getValue('notes') }}
          </p>
        </div>
      }

      @if (hasValue('wallet')) {
        <div class="">
          <p class="tw-m-0 tw-p-0 tw-text-teal-grey-800 tw-text-xs tw-font-medium tw-leading-none">
            {{ getLabel('wallet') }}
          </p>
          <p class="tw-m-0 tw-p-0 tw-text-teal-900 tw-text-sm tw-font-normal tw-leading-tight">
            {{ getValue('wallet') }}
          </p>
        </div>
      }

      @if (hasValue('tokenValue')) {
        <div class="">
          <p class="tw-m-0 tw-p-0 tw-text-teal-grey-800 tw-text-xs tw-font-medium tw-leading-none">
            {{ getLabel('tokenValue') }}
          </p>
          <p class="tw-m-0 tw-p-0 tw-text-teal-900 tw-text-sm tw-font-normal tw-leading-tight">
            {{ getValue('tokenValue') | localizedCurrency }}
          </p>
        </div>
      }

      @if (hasValue('tokenAmount')) {
        <div class="">
          <p class="tw-m-0 tw-p-0 tw-text-teal-grey-800 tw-text-xs tw-font-medium tw-leading-none">
            {{ getLabel('tokenAmount') }}
          </p>
          <p class="tw-m-0 tw-p-0 tw-text-teal-900 tw-text-sm tw-font-normal tw-leading-tight">
            {{ getValue('tokenAmount') }}
          </p>
        </div>
      }

      @if (hasValue('maturityBenefit')) {
        <div class="">
          <p class="tw-m-0 tw-p-0 tw-text-teal-grey-800 tw-text-xs tw-font-medium tw-leading-none">
            {{ getLabel('maturityBenefit') }}
          </p>
          <p class="tw-m-0 tw-p-0 tw-text-teal-900 tw-text-sm tw-font-normal tw-leading-tight">
            {{ getValue('maturityBenefit') | localizedCurrency }}
          </p>
        </div>
      }

      @if (hasValue('repurchaseValue')) {
        <div class="">
          <p class="tw-m-0 tw-p-0 tw-text-teal-grey-800 tw-text-xs tw-font-medium tw-leading-none">
            {{ getLabel('repurchaseValue') }}
          </p>
          <p class="tw-m-0 tw-p-0 tw-text-teal-900 tw-text-sm tw-font-normal tw-leading-tight">
            {{ getValue('repurchaseValue') | localizedCurrency }}
          </p>
        </div>
      }

      @if (hasValue('yearOfConstruction')) {
        <div class="">
          <p class="tw-m-0 tw-p-0 tw-text-teal-grey-800 tw-text-xs tw-font-medium tw-leading-none">
            {{ getLabel('yearOfConstruction') }}
          </p>
          <p class="tw-m-0 tw-p-0 tw-text-teal-900 tw-text-sm tw-font-normal tw-leading-tight">
            {{ getValue('yearOfConstruction') }}
          </p>
        </div>
      }

      @if (hasValue('surfaceArea')) {
        <div class="">
          <p class="tw-m-0 tw-p-0 tw-text-teal-grey-800 tw-text-xs tw-font-medium tw-leading-none">
            {{ getLabel('surfaceArea') }}
          </p>
          <p class="tw-m-0 tw-p-0 tw-text-teal-900 tw-text-sm tw-font-normal tw-leading-tight">
            {{ getValue('surfaceArea') }}
          </p>
        </div>
      }

      @if (hasValue('numberOfResidentialUnits')) {
        <div class="">
          <p class="tw-m-0 tw-p-0 tw-text-teal-grey-800 tw-text-xs tw-font-medium tw-leading-none">
            {{ getLabel('numberOfResidentialUnits') }}
          </p>
          <p class="tw-m-0 tw-p-0 tw-text-teal-900 tw-text-sm tw-font-normal tw-leading-tight">
            {{ getValue('numberOfResidentialUnits') }}
          </p>
        </div>
      }

      @if (hasValue('provider')) {
        <div class="">
          <p class="tw-m-0 tw-p-0 tw-text-teal-grey-800 tw-text-xs tw-font-medium tw-leading-none">
            {{ getLabel('provider') }}
          </p>
          <p class="tw-m-0 tw-p-0 tw-text-teal-900 tw-text-sm tw-font-normal tw-leading-tight">
            {{ getValue('provider') }}
          </p>
        </div>
      }

      @if (hasValue('shares')) {
        <div class="">
          <p class="tw-m-0 tw-p-0 tw-text-teal-grey-800 tw-text-xs tw-font-medium tw-leading-none">
            {{ getLabel('shares') }}
          </p>
          <p class="tw-m-0 tw-p-0 tw-text-teal-900 tw-text-sm tw-font-normal tw-leading-tight">
            {{ getValue('shares') }}
          </p>
        </div>
      }

      @if (hasValue('originalMortgageAmount')) {
        <div class="">
          <p class="tw-m-0 tw-p-0 tw-text-teal-grey-800 tw-text-xs tw-font-medium tw-leading-none">
            {{ getLabel('originalMortgageAmount') }}
          </p>
          <p class="tw-m-0 tw-p-0 tw-text-teal-900 tw-text-sm tw-font-normal tw-leading-tight">
            {{ getValue('originalMortgageAmount') }}
          </p>
        </div>
      }

      @if (hasValue('currentLoanBalance')) {
        <div class="">
          <p class="tw-m-0 tw-p-0 tw-text-teal-grey-800 tw-text-xs tw-font-medium tw-leading-none">
            {{ getLabel('currentLoanBalance') }}
          </p>
          <p class="tw-m-0 tw-p-0 tw-text-teal-900 tw-text-sm tw-font-normal tw-leading-tight">
            {{ getValue('currentLoanBalance') | localizedCurrency }}
          </p>
        </div>
      }

      @if (hasValue('freeMortgageLien')) {
        <div class="">
          <p class="tw-m-0 tw-p-0 tw-text-teal-grey-800 tw-text-xs tw-font-medium tw-leading-none">
            {{ getLabel('freeMortgageLien') }}
          </p>
          <p class="tw-m-0 tw-p-0 tw-text-teal-900 tw-text-sm tw-font-normal tw-leading-tight">
            {{ getValue('freeMortgageLien') }}
          </p>
        </div>
      }
    </div>

    @if (documents.length > 0) {
      <div class="tw-grid tw-grid-cols-1 tw-gap-4 tw-pb-2">
        <p class="tw-m-0 tw-text-color-primary-teal-900 tw-text-base tw-font-mediumtw-leading-normal">
          <span translate>financialAssets.documents.documents</span>
        </p>

        <tealui-list size="small" [items]="documents" (itemSelected)="documentSelected($event)" />
      </div>
    }
  `,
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
    return label ? this.translate.instant(label) : controlName;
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
