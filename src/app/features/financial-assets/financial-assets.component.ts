import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { FinancialAsset } from '@app/shared/models';
import { ConfirmDialogService } from '@app/shared/services/local';
import { FinancialAssetsFacadeService } from '@app/shared/services/facade/financial-assets-facade.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateService } from '@ngx-translate/core';
import { filter } from 'rxjs';
import { FinancialAssetsSidebarComponent } from './financial-assets-sidebar/financial-assets-sidebar.component';

@UntilDestroy()
@Component({
  selector: 'do-financial-assets',
  templateUrl: './financial-assets.component.html',
  styleUrls: ['./financial-assets.component.scss'],
})
export class FinancialAssetsComponent implements OnInit {
  @ViewChild(FinancialAssetsSidebarComponent) sidebar: FinancialAssetsSidebarComponent;

  public financialAssets$ = this.financialAssetsFacadeService.getFinanceAssets();

  private financialAssets: FinancialAsset[] = [];

  public isLoadingFinancialAssets$ = this.financialAssetsFacadeService.getFinanceAssetsLoadingState();

  public activeFinancialAsset: FinancialAsset;

  public financialAssetTabs = [
    {
      label: this.translateService.instant('financialAssets.active'),
      route: routesList.financialAssetsActive,
    },
    {
      label: this.translateService.instant('financialAssets.archive'),
      route: routesList.financialAssetsArchive,
    },
  ] as const;

  public activeTab: string = routesList.financialAssetsActive;

  get activeTabIndex(): number {
    const activeIndex = this.financialAssetTabs.findIndex((item) => item.route === this.activeTab);
    return activeIndex !== -1 ? activeIndex : 0;
  }

  get isArchivePage(): boolean {
    return this.activeTab === routesList.financialAssetsArchive;
  }

  constructor(
    private financialAssetsFacadeService: FinancialAssetsFacadeService,
    private financialAssetFacadeService: FinancialAssetsFacadeService,
    private confirmDialogService: ConfirmDialogService,
    private router: Router,
    private route: ActivatedRoute,
    private translateService: TranslateService,
  ) {}

  ngOnInit(): void {
    this.financialAssetsFacadeService.fetchFinancialAssets();
    this.financialAssets$.pipe(untilDestroyed(this)).subscribe((financialAsset) => {
      this.financialAssets = financialAsset;
    });

    this.fetchAssets();

    this.router.events
      .pipe(
        untilDestroyed(this),
        filter((ev) => ev instanceof NavigationEnd),
      )
      .subscribe(() => {
        this.selectAsset(null);
        this.fetchAssets();
      });

      this.route.queryParams.pipe(untilDestroyed(this)).subscribe((params) => {
        const { assetId, focusField } = params;
        if (assetId) {
          const asset = this.financialAssets.find((item) => item.id === +assetId);
          if (asset) {
            setTimeout(() => {
              this.selectAsset(asset);
              this.sidebar.focusInputField(focusField);
            }, 0);
          }
        }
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

  private fetchAssets(): void {
    this.activeTab = this.route.snapshot.paramMap.get('id');
    this.financialAssetsFacadeService.fetchFinancialAssets(null, this.isArchivePage);
  }

  public tabChange(ev): void {
    this.router.navigate([routesList.financialAssets, this.financialAssetTabs[ev.index].route]);
  }

  public selectAsset(financialAsset: FinancialAsset = null): void {
    this.activeFinancialAsset = financialAsset;
  }
}
