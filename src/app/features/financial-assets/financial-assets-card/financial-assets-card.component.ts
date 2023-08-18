import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FinancialAsset, FinancialAssetType, FinancialAssetLanguageEnum } from '@app/shared/models';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'do-financial-assets-card',
  templateUrl: './financial-assets-card.component.html',
  styleUrls: ['./financial-assets-card.component.scss'],
})
export class FinancialAssetsCardComponent {
  public readonly symbolsAmoutForTooltip = 22;

  @Input() public financialAsset: FinancialAsset = null;

  @Input() public isSelected = false;

  @Output() private selectAsset = new EventEmitter<FinancialAsset>();

  constructor(private translateService: TranslateService) {}

  public formatFinancialAssetName(type: FinancialAssetType): string {
    return this.translateService.instant(FinancialAssetLanguageEnum[type] || '') || '';
  }

  public onEditClick(): void {
    this.selectAsset.emit(this.financialAsset);
  }
}
