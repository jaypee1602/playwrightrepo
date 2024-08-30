import { Component, Input } from '@angular/core';
import { FinancialAsset, FinancialAssetLanguageEnum, FinancialAssetType } from '@app/shared/models';
import { FinancialAssetsService } from '@app/shared/services/local/financial-assets.service';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateService } from '@ngx-translate/core';
import { routesList } from '@app/shared/constants';

@UntilDestroy()
@Component({
  selector: 'do-financial-assets-dashboard-card',
  templateUrl: './financial-assets-dashboard-card.component.html',
  styleUrls: ['./financial-assets-dashboard-card.component.scss'],
})
export class FinancialAssetsDashboardCardComponent {
  public routesList = routesList;

  protected _financialAsset: FinancialAsset = null;

  public growthRate: number = 0;

  @Input() set financialAsset(value: FinancialAsset) {
    this._financialAsset = value;
    if (value.marketValue && value.acquisitionValue) {
      this.growthRate = ((value.marketValue - value.acquisitionValue) / value.acquisitionValue) * 100;
      this.growthRate = parseFloat(this.growthRate.toFixed(2));
    }
  }

  constructor(
    private financialAssetsService: FinancialAssetsService,
    private translateService: TranslateService,
  ) {}

  public calculateIncreaseValue(marketValue: number, acquisitionValue: number): number {
    return this.financialAssetsService.calculateIncreaseInValue(marketValue, acquisitionValue);
  }

  public formatFinancialAssetName(type: FinancialAssetType): string {
    return this.translateService.instant(FinancialAssetLanguageEnum[type] || '') || '';
  }
}
