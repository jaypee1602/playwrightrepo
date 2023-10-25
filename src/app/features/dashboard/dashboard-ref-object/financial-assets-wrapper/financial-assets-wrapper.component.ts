import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { FinancialAssetsFacadeService } from '@app/shared/services/facade/financial-assets-facade.service';
import { UntilDestroy } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-financial-assets-wrapper',
  templateUrl: './financial-assets-wrapper.component.html',
  styleUrls: ['./financial-assets-wrapper.component.scss'],
})
export class FinancialAssetsWrapperComponent {
  public getFinancialAssets$ = this.financialAssetsFacadeService.getFinanceAssets();

  public isLoadingFinancialAssets$ = this.financialAssetsFacadeService.getFinanceAssetsLoadingState();

  constructor(
    private financialAssetsFacadeService: FinancialAssetsFacadeService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  public returnBackToRefObjectInfo(): void {
    const refObjectId = this.route.snapshot.paramMap.get('id');
    this.router.navigate([routesList.dashboard, refObjectId]);
  }
}
