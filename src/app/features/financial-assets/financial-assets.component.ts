import { Component, OnInit } from '@angular/core';
import { FinancialAsset } from '@app/shared/models';
import { FinancialAssetsFacadeService } from '@app/shared/services/local/financial-assets-facade.service';

@Component({
  selector: 'do-financial-assets',
  templateUrl: './financial-assets.component.html',
  styleUrls: ['./financial-assets.component.scss'],
})
export class FinancialAssetsComponent implements OnInit {
  public financialAssets$ = this.financialAssetsFacadeService.getFinanceAssets();

  public isLoadingFinancialAssets$ = this.financialAssetsFacadeService.getFinanceAssetsLoadingState();

  public activeFinancialAsset: FinancialAsset;

  constructor(private financialAssetsFacadeService: FinancialAssetsFacadeService) {}

  ngOnInit(): void {
    this.financialAssetsFacadeService.fetchFinancialAssets();
  }

  public selectAsset(financialAsset: FinancialAsset = null): void {
    this.activeFinancialAsset = financialAsset;
  }
}
