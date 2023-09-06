import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FinancialAsset, FinancialAssetLanguageEnum, FinancialAssetType } from '@app/shared/models';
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

  @Output() private archiveAttempt = new EventEmitter<number>();

  constructor(private translateService: TranslateService) {}

  public formatFinancialAssetName(type: FinancialAssetType): string {
    return this.translateService.instant(FinancialAssetLanguageEnum[type] || '') || '';
  }

  public archiveFinancialAsset(): void {
    this.archiveAttempt.emit(this.financialAsset.id);
  }

  public onEditClick(): void {
    if (!this.financialAsset.archived) {
      this.selectAsset.emit(this.financialAsset);
    }
  }
}
