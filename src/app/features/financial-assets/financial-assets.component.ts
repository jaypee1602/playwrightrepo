import { AfterViewInit, Component, computed, effect, OnInit, signal, ViewChild } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { ConfirmDialogService } from '@app/shared/services/local';
import { FinancialAssetsFacadeService } from '@app/shared/services/facade/financial-assets-facade.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateService } from '@ngx-translate/core';
import { filter } from 'rxjs';
import { FinancialAssetsGraphqlService } from '@app/shared/services/graphql/financial-assets.graphql.service';
import { PageType } from '@app/shared/grapql/graphql-types';
import {
  FinancialAssetConnection,
  FinancialAsset,
  PageOrder,
  StandardFinancialAssetOutput,
} from '@app/shared/grapql/graphql-types/financial-assets.graphql-type';
import { QueryRef } from 'apollo-angular';
import { InformationUnit } from '@app/shared/models';
import { FinancialAssetsSidebarNgComponent } from './financial-assets-sidebar-ng/financial-assets-sidebar-ng.component';

@UntilDestroy()
@Component({
  selector: 'do-financial-assets',
  templateUrl: './financial-assets.component.html',
  styleUrls: ['./financial-assets.component.scss'],
})
export class FinancialAssetsComponent implements OnInit {
  @ViewChild(FinancialAssetsSidebarNgComponent) sidebar: FinancialAssetsSidebarNgComponent;

  public sidebarActivated = signal<boolean>(false);

  public informationUnits = signal<InformationUnit[]>([]);

  private financialAssets = signal<FinancialAsset[]>([]);

  public isLoadingFinancialAssets = signal<boolean>(false);

  public canBeSetToActive = signal<boolean>(false);

  public focusField = signal<string | null>(null);

  public activeFinancialAsset = signal<FinancialAsset | null>(null);

  public queuedAsset = signal<FinancialAsset | null>(null);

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

  public activeTab = signal<string>(routesList.financialAssetsActive);

  public activeTabIndex = computed(() => {
    const activeIndex = this.financialAssetTabs.findIndex((item) => item.route === this.activeTab());
    return activeIndex !== -1 ? activeIndex : 0;
  });

  public isArchivePage = computed(() => this.activeTab() === routesList.financialAssetsArchive);

  public switchTabs(): void {
    if (this.isArchivePage()) {
      this.getAllFinancialAssets()
        .refetch()
        .then((res) => {
          const { edges } = res.data.financialAssets;
          this.financialAssets.set(edges.map((edge) => edge.node));
          console.log('financialAssets on switchTabs', this.financialAssets());
        });
    } else {
      this.initFinancialAssets();
      console.log('financialAssets on switchTabs', this.financialAssets());
    }
  }

  public standardAssetToSelect = signal<StandardFinancialAssetOutput | null>(null);

  constructor(
    private financialAssetFacadeService: FinancialAssetsFacadeService,
    private financialAssetsService: FinancialAssetsGraphqlService,
    private confirmDialogService: ConfirmDialogService,
    private router: Router,
    private route: ActivatedRoute,
    private translateService: TranslateService,
  ) {}

  ngOnInit(): void {
    this.initFinancialAssets();
    this.router.events
      .pipe(
        untilDestroyed(this),
        filter((ev) => ev instanceof NavigationEnd),
      )
      .subscribe(() => {
        const currentRoute = this.router.url;
        console.log('currentRoute', currentRoute);
        if (currentRoute.includes(routesList.financialAssetsArchive)) {
          this.activeTab.set(routesList.financialAssetsArchive);
        } else {
          this.activeTab.set(routesList.financialAssetsActive);
        }
        this.switchTabs();
      });

    this.route.queryParams.pipe(untilDestroyed(this)).subscribe((params) => {
      const { assetId, focusField } = params;
      if (assetId) {
        const asset = this.financialAssets().find((item) => item.id === assetId);
        if (asset) {
          console.log('navigate to asset field ', focusField);
          console.log('of asset', asset);
          setTimeout(() => {
            this.focusField.set(focusField);
            this.queuedAsset.set(asset);
          }, 500);
        }
      }
    });
  }

  public financialAssetTrackBy(id: number) {
    return id;
  }

  public setCanBeSetToActive(value: boolean): void {
    this.canBeSetToActive.set(value);
    if (value && this.queuedAsset()) {
      this.selectAsset(this.queuedAsset());
    }
  }

  public refetchFinancialAssets(): void {
    this.isLoadingFinancialAssets.set(true);
    this.getAllFinancialAssets()
      .refetch()
      .then((res) => {
        const { edges } = res.data.financialAssets;
        this.financialAssets.set(edges.map((edge) => edge.node));
        this.isLoadingFinancialAssets.set(false);

        if (this.standardAssetToSelect()) {
          console.log('Asset to Select', this.standardAssetToSelect());
          const freshAsset = this.financialAssets().find(
            (item) => String(item.id) === this.standardAssetToSelect().id,
          );
          if (freshAsset) {
            console.log('freshAsset', freshAsset);
            this.selectAsset(freshAsset);
            this.standardAssetToSelect.set(null);
          }
        } else {
          this.selectAsset(null);
        }
      });
  }

  public initFinancialAssets(): void {
    this.isLoadingFinancialAssets.set(true);
    this.getAllFinancialAssets()
      .valueChanges.pipe(untilDestroyed(this))
      .subscribe((res) => {
        this.financialAssets.set(res?.data?.financialAssets?.edges?.map((edge) => edge.node) ?? []);
        this.isLoadingFinancialAssets.set(false);

        /** if (this.standardAssetToSelect()) {
          console.log('Asset to Select', this.standardAssetToSelect());
          const freshAsset = this.financialAssets().find(
            (item) => String(item.id) === this.standardAssetToSelect().id,
          );
          if (freshAsset) {
            console.log('freshAsset', freshAsset);
            this.selectAsset(freshAsset);
            this.standardAssetToSelect.set(null);
          }
        } else {
          this.selectAsset(null);
        } */
      });
  }

  public getAllFinancialAssets(): QueryRef<{
    financialAssets: FinancialAssetConnection;
  }> {
    return this.financialAssetsService.getFinancialAssets({
      unitId: null,
      archived: this.isArchivePage(),
      orderBy: 'ID',
      pageContext: {
        pageSize: 100,
        pageType: PageType.Next,
        pageOrder: PageOrder.Ascending,
        cursor: null,
      },
    });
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
    return this.financialAssets().find((item) => item.id === this.activeFinancialAsset()?.id);
  }

  public tabChange(ev): void {
    this.router.navigate([routesList.financialAssets, this.financialAssetTabs[ev.index].route]);
  }

  public selectAsset(financialAsset: StandardFinancialAssetOutput | null): void {
    if (financialAsset !== null) {
      const selectedAsset = this.financialAssets().find((item) => item.id === financialAsset.id);
      if (!this.activeFinancialAsset()) {
        this.activeFinancialAsset.set(selectedAsset);
      } else if (selectedAsset === this.queuedAsset() && !this.canBeSetToActive()) {
        this.queuedAsset.set(null);
        setTimeout(() => this.queuedAsset.set(selectedAsset), 0);
      } else if (this.canBeSetToActive()) {
        this.activeFinancialAsset.set(selectedAsset);
      } else if (selectedAsset !== null && selectedAsset !== this.queuedAsset()) {
        this.queuedAsset.set(selectedAsset);
      }
    } else if (this.queuedAsset() !== null && this.canBeSetToActive()) {
      this.activeFinancialAsset.set(this.queuedAsset());
      this.queuedAsset.set(null);
    } else if (financialAsset === null) {
      this.activeFinancialAsset.set(null);
    }
  }

  public selectSavedAsset(event: {
    asset: StandardFinancialAssetOutput;
    updateFinancialAssetsWithAttachments: boolean;
  }): void {
    this.standardAssetToSelect.set(event.asset);
    if (event.updateFinancialAssetsWithAttachments) {
      this.refetchFinancialAssets();
    } else {
      this.financialAssetsService
        .getFinancialAsset(Number(event.asset.id))
        .valueChanges.pipe(untilDestroyed(this))
        .subscribe((res) => {
          const { financialAsset } = res.data;
          this.queuedAsset.set(financialAsset);
        });
    }
  }

  public reloadOnArchive(): void {
    this.standardAssetToSelect.set(null);
    this.getAllFinancialAssets().refetch();
  }
}
