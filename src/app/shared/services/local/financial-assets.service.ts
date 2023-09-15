import { Injectable } from '@angular/core';
import { FinancialAsset } from '@app/shared/models';

@Injectable({
  providedIn: 'root',
})
export class FinancialAssetsService {
  public calculateMarketValue(finAssets: FinancialAsset[]): number {
    return finAssets.reduce((sum, asset) => sum + asset.marketValue, 0);
  }

  public calculateAcquisitionValue(finAssets: FinancialAsset[]): number {
    return finAssets.reduce((sum, asset) => sum + (asset.acquisitionValue || 0), 0);
  }

  public calculateIncreaseInValue(marketValue: number, acquisitionValue: number): number {
    const result = marketValue - acquisitionValue;
    return !isNaN(result) ? result : 0;
  }
}
