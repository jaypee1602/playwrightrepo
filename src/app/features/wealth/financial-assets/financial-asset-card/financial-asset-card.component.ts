import { CommonModule } from '@angular/common';
import { Component, computed, HostBinding, HostListener, input, output } from '@angular/core';
import { LocalizedCurrencyPipe } from '@app/shared/pipes/localized-currency.pipe';
import { LocalizedDatePipe } from '@app/shared/pipes/localized-date.pipe';
import { SharedModule } from '@app/shared/shared.module';
import { TranslateService } from '@ngx-translate/core';
import {
  TealUIButtonComponent,
  TealUIIconComponent,
  TealUIImageInputComponent,
  TealUITrendComponent,
} from '@teal-ui';
import { FinancialAssetItem } from '../financial-assets.interface';
import { IconMap } from '../icon-map';
import { LocalizedNumberPipe } from '@app/shared/pipes/localized-number.pipe';
import { FinancialAssetType } from '@app/shared/graphql.generated';

@Component({
  standalone: true,
  selector: 'do-financial-assets-card',
  imports: [
    CommonModule,
    SharedModule,
    TealUIIconComponent,
    TealUITrendComponent,
    TealUIButtonComponent,
    TealUIImageInputComponent,
  ],
  providers: [LocalizedDatePipe, LocalizedCurrencyPipe, LocalizedNumberPipe],
  templateUrl: './financial-asset-card.component.html',
  host: {
    '[attr.data-active]': 'active()',
    'atrr.role': 'button',
    tabindex: '0',
  },
})
export class FinancialAssetCardComponent {
  financialAsset = input.required<FinancialAssetItem>();
  active = input<boolean>(false);

  edit = output<FinancialAssetItem['id']>();
  documents = output<FinancialAssetItem['id']>();

  constructor(
    private readonly translateService: TranslateService,
    private readonly localizedCurrency: LocalizedCurrencyPipe,
    private readonly localizedNumberPipe: LocalizedNumberPipe,
    private readonly localizedDatePipe: LocalizedDatePipe,
  ) {}

  public onEditClick(): void {
    if (!this.financialAsset().archived) {
      this.edit.emit(this.financialAsset().id);
    }
  }

  @HostBinding('class')
  get hostClasses(): string {
    return [
      'tw-flex tw-flex-col',
      'tw-cursor-pointer',
      'tw-p-4',
      'tw-bg-white',
      'tw-rounded-lg tw-outline tw-outline-1 tw-outline-teal-grey-300 data-[active=true]:tw-outline-4 data-[active=true]:tw-outline-mint-400',
      'tw-shadow-sm hover:tw-shadow-md',
      'tw-group',
      'tw-cursor-inherit',
    ].join(' ');
  }

  @HostListener('click')
  @HostListener('keydown.enter')
  public onClick(): void {
    this.onEditClick();
  }

  private assetType = computed(() => {
    return this.financialAsset().type;
  });

  protected icon = computed(() => {
    const type = this.financialAsset().type;
    return IconMap[type] ?? 'monoFog';
  });

  protected image = computed(() => {
    const hasImage = !!this.financialAsset().imageUrl && this.financialAsset().imageUrl.length > 0;
    return hasImage ? this.financialAsset().imageUrl : 'assets/images/financial-assets/IMG_PLACEHOLDER.svg';
  });

  protected hasLocation = computed(() => {
    const hasLocation = !!this.financialAsset().location && this.financialAsset().location.length > 0;
    return hasLocation;
  });

  protected showTrend = computed(() => {
    const type = this.financialAsset().type;
    const hasMarketValue =
      this.financialAsset().marketValue !== undefined && this.financialAsset().marketValue !== null;
    const hasAcquisitionValue =
      this.financialAsset().acquisitionValue !== undefined && this.financialAsset().acquisitionValue !== null;
    return (
      type !== FinancialAssetType.BankAccount &&
      type !== FinancialAssetType.Loan &&
      hasMarketValue &&
      hasAcquisitionValue
    );
  });

  protected marketTitle = computed(() => {
    const type = this.assetType();

    if (type === FinancialAssetType.RetirementProvision) {
      return this.translateService.instant('financialAssets.maturityBenefit');
    }

    if (type === FinancialAssetType.InvestmentAccount) {
      return this.translateService.instant('financialAssets.portfolioValue');
    }

    if (type === FinancialAssetType.BankAccount || type === FinancialAssetType.Loan) {
      return this.translateService.instant('financialAssets.saldo');
    }

    return this.translateService.instant('financialAssets.marketValue');
  });

  protected marketValue = computed(() => {
    const type = this.assetType();

    if (type === FinancialAssetType.RetirementProvision) {
      return this.financialAsset().maturityBenefit;
    }

    return this.financialAsset().marketValue;
  });

  protected marketValueTrend = computed(() => {
    const marketValue = this.marketValue();
    const acquisitionValue = this.financialAsset().acquisitionValue;
    const growth = marketValue - acquisitionValue;

    const growthRate = (growth / acquisitionValue) * 100;

    let trend = 'UP';
    if (growthRate < 0) {
      trend = 'DOWN';
    } else if (growthRate === 0) {
      trend = 'STAGNATING';
    }

    return {
      trend,
      text: [this.localizedCurrency.transform(growthRate, '%'), this.localizedCurrency.transform(growth)],
    };
  });

  protected details = computed(() => {
    const type = this.assetType();

    const isStandard =
      type === FinancialAssetType.Vehicle ||
      type === FinancialAssetType.Jewelry ||
      type === FinancialAssetType.Yacht ||
      type === FinancialAssetType.PreciousMetal ||
      type === FinancialAssetType.Artwork ||
      type === FinancialAssetType.Other;

    const result = [];

    if (type === FinancialAssetType.RetirementProvision) {
      result.push({
        id: 'purchase price',
        label: this.translateService.instant('financialAssets.maturityBenefit'),
        value: this.localizedCurrency.transform(this.financialAsset().acquisitionValue),
      });
    }

    if (type === FinancialAssetType.PrivateEquity) {
      result.push({
        id: 'purchase price',
        label: this.translateService.instant('financialAssets.capitalAmount'),
        value: this.localizedCurrency.transform(this.financialAsset().acquisitionValue),
      });
    }

    if (
      isStandard ||
      type === FinancialAssetType.RealEstate ||
      type === FinancialAssetType.InvestmentAccount
    ) {
      result.push({
        id: 'purchase price',
        label: this.translateService.instant('financialAssets.purchasePrice'),
        value: this.localizedCurrency.transform(this.financialAsset().acquisitionValue),
      });
    }

    if (type !== FinancialAssetType.InvestmentAccount) {
      const acquisitionDate = this.financialAsset().acquisitionDate;
      const label =
        isStandard || type === FinancialAssetType.RealEstate
          ? 'financialAssets.purchaseDate'
          : 'financialAssets.startDate';

      if (acquisitionDate) {
        result.push({
          id: 'acquisition date',
          label: this.translateService.instant(label),
          value: this.localizedDatePipe.transform(acquisitionDate),
        });
      }

      if (type === FinancialAssetType.CryptoCurrency) {
        result.push({
          id: 'token amount',
          label: this.translateService.instant('financialAssets.tokenAmount'),
          value: this.localizedNumberPipe.transform(this.financialAsset().tokenAmount, '0.0-8'),
        });
      }
    }

    return result;
  });

  showDocuments(e: MouseEvent) {
    e.stopPropagation();
    e.preventDefault();
    this.documents.emit(this.financialAsset().id);
  }
}
