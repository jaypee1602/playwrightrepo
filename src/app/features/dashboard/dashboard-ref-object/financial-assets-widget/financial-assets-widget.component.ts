import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FinancialAssetsFacadeService } from '@app/shared/services/facade/financial-assets-facade.service';
import { FinancialAssetsService } from '@app/shared/services/local/financial-assets.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { map } from 'rxjs';

@UntilDestroy()
@Component({
  selector: 'do-financial-assets-widget',
  templateUrl: './financial-assets-widget.component.html',
  styleUrls: ['./financial-assets-widget.component.scss'],
})
export class FinancialAssetsWidgetComponent implements OnInit {
  private getFinancialAssets$ = this.financialAssetsFacadeService.getFinanceAssets();

  public marketValue = 0;

  public acquisitionValue = 0;

  public increaseInValue = 0;

  public costValue = 0;

  constructor(
    private route: ActivatedRoute,
    private financialAssetsFacadeService: FinancialAssetsFacadeService,
    private financialAssetsService: FinancialAssetsService,
  ) {}

  ngOnInit(): void {
    this.route.params
      .pipe(
        untilDestroyed(this),
        map((params) => params?.id),
      )
      .subscribe((value: string) => {
        this.financialAssetsFacadeService.fetchFinancialAssets(+value);
      });

    this.getFinancialAssets$.pipe(untilDestroyed(this)).subscribe((item) => {
      this.marketValue = this.financialAssetsService.calculateMarketValue(item);
      this.acquisitionValue = this.financialAssetsService.calculateAcquisitionValue(item);
      this.increaseInValue = this.financialAssetsService.calculateIncreaseInValue(
        this.marketValue,
        this.acquisitionValue,
      );
    });
  }
}
