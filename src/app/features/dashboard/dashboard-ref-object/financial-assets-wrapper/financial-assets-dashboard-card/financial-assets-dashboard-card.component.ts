import { Component, input, Input, output } from '@angular/core';
import { FinancialAsset, FinancialAssetLanguageEnum, FinancialAssetType } from '@app/shared/models';
import { FinancialAssetsService } from '@app/shared/services/local/financial-assets.service';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { routesList } from '@app/shared/constants';
import { CommonModule } from '@angular/common';
import { SharedModule } from '@app/shared/shared.module';
import { GeneralApiService } from '@app/shared/services/api';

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

  public growthRate: number = 0;

  public imageUrl: string | null = null;

  @Input() set financialAsset(value: FinancialAsset) {
    this._financialAsset = value;
    if (value.imageId !== 'null' && value.imageId !== null) {
      const filePreview = this.generalApiService.getFilePreviewUrl(value.imageId);
      filePreview.subscribe((file) => {
        this.imageUrl = file.fileURL;
      });
    }
    if (value.marketValue && value.acquisitionValue) {
      this.growthRate = ((value.marketValue - value.acquisitionValue) / value.acquisitionValue) * 100;
      this.growthRate = parseFloat(this.growthRate.toFixed(2));
    }
  }

  public isSelected = input<boolean>(false);

  public selectAsset = output<FinancialAsset | null>();

  constructor(
    private financialAssetsService: FinancialAssetsService,
    private translateService: TranslateService,
    private generalApiService: GeneralApiService,
  ) {}

  public calculateIncreaseValue(marketValue: number, acquisitionValue: number): number {
    return this.financialAssetsService.calculateIncreaseInValue(marketValue, acquisitionValue);
  }

  public onSelectAsset(): void {
    if (this.isSelected()) {
      this.selectAsset.emit(null);
    } else {
      this.selectAsset.emit(this._financialAsset);
    }
  }

  public formatFinancialAssetName(type: FinancialAssetType): string {
    return this.translateService.instant(FinancialAssetLanguageEnum[type] || '') || '';
  }
}
