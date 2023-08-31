import { Component, OnInit } from '@angular/core';
import { FinancialAsset } from '@app/shared/models';
import { ConfirmDialogService } from '@app/shared/services/local';
import { FinancialAssetsFacadeService } from '@app/shared/services/local/financial-assets-facade.service';
import { TranslateService } from '@ngx-translate/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-financial-assets',
  templateUrl: './financial-assets.component.html',
  styleUrls: ['./financial-assets.component.scss'],
})
export class FinancialAssetsComponent implements OnInit {
  public financialAssets$ = this.financialAssetsFacadeService.getFinanceAssets();

  private financialAssets: FinancialAsset[] = [];

  public isLoadingFinancialAssets$ = this.financialAssetsFacadeService.getFinanceAssetsLoadingState();

  public activeFinancialAsset: FinancialAsset;

  constructor(
    private financialAssetsFacadeService: FinancialAssetsFacadeService,
    private financialAssetFacadeService: FinancialAssetsFacadeService,
    private confirmDialogService: ConfirmDialogService,
    private translateService: TranslateService,
  ) {}

  ngOnInit(): void {
    this.financialAssetsFacadeService.fetchFinancialAssets();
    this.financialAssets$.pipe(untilDestroyed(this)).subscribe((financialAsset) => {
      this.financialAssets = financialAsset;
    });
  }

  public financialAssetTrackBy(id: number) {
    return id;
  }

  public archiveFinancialAsset(financialAssetId: number): void {
    this.confirmDialogService
      .open(
        this.translateService.instant('financialAssets.archiveConfirmTitle'),
        this.translateService.instant('financialAssets.archive'),
        undefined,
        'dialog-danger',
        this.translateService.instant('financialAssets.archiveConfirmTextContent'),
      )
      .subscribe((value) => {
        if (value) {
          this.financialAssetFacadeService.archiveFinancialAsset(financialAssetId);
        }
      });
  }

  public getActiveFinancialAsset(): FinancialAsset {
    return this.financialAssets.find((item) => item.id === this.activeFinancialAsset?.id);
  }

  public selectAsset(financialAsset: FinancialAsset = null): void {
    this.activeFinancialAsset = financialAsset;
  }
}
