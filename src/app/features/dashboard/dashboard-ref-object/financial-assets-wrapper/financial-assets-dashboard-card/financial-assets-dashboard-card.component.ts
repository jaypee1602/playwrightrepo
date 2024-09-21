import { Component, input, Input, output, signal } from '@angular/core';
import { FinancialAssetLanguageEnum, FinancialAssetType } from '@app/shared/models';
import { FinancialAssetsService } from '@app/shared/services/local/financial-assets.service';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { routesList } from '@app/shared/constants';
import { CommonModule } from '@angular/common';
import { SharedModule } from '@app/shared/shared.module';
import { GeneralApiService } from '@app/shared/services/api';
import {
  FinancialAsset,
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

  public growthRate: number = 0;

  public imageUrl: string | null = null;

  public currentRoute = input<string>('');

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

  public selectAsset = output<StandardFinancialAssetOutput | null>();

  public focusField = output<string>();

  public sharedFocusField = signal<boolean>(false);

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
    if (!this._financialAsset) return;
    if (this.currentRoute().includes(this.routesList.financialAssetsActive)) {
      this.focusField.emit('acquisitionLocation');
      this.sharedFocusField.set(true);
    } else {
      this.router.navigate([this.routesList.financialAssetsActive], {
        queryParams: { assetId: this._financialAsset.id, focusField: 'acquisitionLocation' },
      });
    }
  }

  public onSetDate(): void {
    if (!this._financialAsset) return;
    if (this.currentRoute().includes(this.routesList.financialAssetsActive)) {
      this.focusField.emit('acquisitionDate');
    } else {
      this.router.navigate([this.routesList.financialAssetsActive], {
        queryParams: { assetId: this._financialAsset.id, focusField: 'acquisitionDate' },
      });
    }
  }

  public formatFinancialAssetName(type: FinancialAssetType): string {
    return this.translateService.instant(FinancialAssetLanguageEnum[type] || '') || '';
  }
}
