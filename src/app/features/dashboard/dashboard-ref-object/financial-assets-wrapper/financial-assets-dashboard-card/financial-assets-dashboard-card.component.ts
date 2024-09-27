import { Component, input, Input, output, signal } from '@angular/core';
import { FinancialAssetLanguageEnum, FinancialAssetType, FinancialAssetTypeEnum } from '@app/shared/models';
import { FinancialAssetsService } from '@app/shared/services/local/financial-assets.service';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { routesList } from '@app/shared/constants';
import { CommonModule } from '@angular/common';
import { SharedModule } from '@app/shared/shared.module';
import { GeneralApiService } from '@app/shared/services/api';
import {
  AssetCategory,
  AssetCategoryEnum,
  FinancialAsset,
  InstitutionalFinancialAsset,
  StandardFinancialAsset,
  StandardFinancialAssetOutput,
} from '@app/shared/grapql/graphql-types/financial-assets.graphql-type';
import { Router } from '@angular/router';

@UntilDestroy()
@Component({
  selector: 'do-financial-assets-dashboard-card',
  templateUrl: './financial-assets-dashboard-card.component.html',
  styleUrls: ['./financial-assets-dashboard-card.component.scss'],
  standalone: true,
  imports: [CommonModule, TranslateModule, SharedModule],
})
export class FinancialAssetsDashboardCardComponent {
  public routesList = routesList;

  protected _financialAsset: FinancialAsset = null;

  public financialAssetTypeEnum = FinancialAssetTypeEnum;

  public assetCategoryEnum = AssetCategoryEnum;

  public growthRate: number = 0;

  public imageUrl: string | null = null;

  public currentRoute = input<string>('');

  public assetCategory = signal<AssetCategory>(AssetCategoryEnum.STANDARD);

  @Input() set financialAsset(value: FinancialAsset) {
    this._financialAsset = value;
    this.assetCategory.set(value.assetCategory as AssetCategory);
    if (value.imageId !== 'null' && value.imageId !== null) {
      const filePreview = this.generalApiService.getFilePreviewUrl(value.imageId);
      filePreview.subscribe((file) => {
        this.imageUrl = file.fileURL;
      });
    }

    if (value.assetCategory === AssetCategoryEnum.CRYPTO_CURRENCY && value.tokenValue && value.tokenAmount) {
      this.growthRate =
        ((value.tokenValue * value.tokenAmount - value.acquisitionValue) / value.acquisitionValue) * 100;
      this.growthRate = parseFloat(this.growthRate.toFixed(2));
    } else if (
      (value.assetCategory === AssetCategoryEnum.STANDARD ||
        value.assetCategory === AssetCategoryEnum.COMPANY ||
        value.assetCategory === AssetCategoryEnum.REAL_ESTATE) &&
      value.marketValue &&
      value.acquisitionValue
    ) {
      this.growthRate = ((value.marketValue - value.acquisitionValue) / value.acquisitionValue) * 100;
      this.growthRate = parseFloat(this.growthRate.toFixed(2));
    } else if (
      value.assetCategory === AssetCategoryEnum.RETIREMENT_PROVISION &&
      value.maturityBenefit &&
      value.acquisitionValue
    ) {
      this.growthRate = ((value.maturityBenefit - value.acquisitionValue) / value.acquisitionValue) * 100;
      this.growthRate = parseFloat(this.growthRate.toFixed(2));
    }
  }

  public financialAssetNG = input<StandardFinancialAsset | InstitutionalFinancialAsset>();

  public isSelected = input<boolean>(false);

  public selectAsset = output<StandardFinancialAssetOutput | null>();

  public focusField = output<string>();

  constructor(
    private financialAssetsService: FinancialAssetsService,
    private translateService: TranslateService,
    private generalApiService: GeneralApiService,
    private router: Router,
  ) {}

  public calculateIncreaseValue(marketValue: number, acquisitionValue: number): number {
    return this.financialAssetsService.calculateIncreaseInValue(marketValue, acquisitionValue);
  }

  public onSelectAsset(): void {
    if (!this.isSelected()) {
      this.selectAsset.emit({ id: this._financialAsset.id.toString() });
    }
  }

  public onSetLocation(): void {
    if (this.currentRoute().includes(this.routesList.financialAssetsActive)) {
      this.focusField.emit('acquisitionLocation');
    } else {
      this.router.navigate([`/${this.routesList.financialAssets}/${this.routesList.financialAssetsActive}`], {
        queryParams: { assetId: this._financialAsset.id, focusField: 'acquisitionLocation' },
      });
    }
  }

  public onSetDate(): void {
    if (this.currentRoute().includes(this.routesList.financialAssetsActive)) {
      this.focusField.emit('acquisitionDate');
    } else {
      this.router.navigate([`/${this.routesList.financialAssets}/${this.routesList.financialAssetsActive}`], {
        queryParams: { assetId: this._financialAsset.id, focusField: 'acquisitionDate' },
      });
    }
  }

  public onSetProvider(): void {
    if (this.currentRoute().includes(this.routesList.financialAssetsActive)) {
      this.focusField.emit('provider');
    } else {
      this.router.navigate([`/${this.routesList.financialAssets}/${this.routesList.financialAssetsActive}`], {
        queryParams: { assetId: this._financialAsset.id, focusField: 'provider' },
      });
    }
  }

  public onSetWallet(): void {
    if (this.currentRoute().includes(this.routesList.financialAssetsActive)) {
      this.focusField.emit('wallet');
    } else {
      this.router.navigate([`/${this.routesList.financialAssets}/${this.routesList.financialAssetsActive}`], {
        queryParams: { assetId: this._financialAsset.id, focusField: 'wallet' },
      });
    }
  }

  public onSetTokenAmount(): void {
    if (this.currentRoute().includes(this.routesList.financialAssetsActive)) {
      this.focusField.emit('tokenAmount');
    } else {
      this.router.navigate([`/${this.routesList.financialAssets}/${this.routesList.financialAssetsActive}`], {
        queryParams: { assetId: this._financialAsset.id, focusField: 'tokenAmount' },
      });
    }
  }

  public formatFinancialAssetName(type: FinancialAssetType): string {
    return this.translateService.instant(FinancialAssetLanguageEnum[type] || '') || '';
  }
}
