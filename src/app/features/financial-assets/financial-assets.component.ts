import { Component, computed, effect, Injector, OnInit, signal, ViewChild } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { ConfirmDialogService } from '@app/shared/services/local';
import { FinancialAssetsFacadeService } from '@app/shared/services/facade/financial-assets-facade.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateService } from '@ngx-translate/core';
import { catchError, filter, of } from 'rxjs';
import { FinancialAssetsGraphqlService } from '@app/shared/services/graphql/financial-assets.graphql.service';
import { PageType } from '@app/shared/grapql/graphql-types';
import {
  FinancialAssetConnection,
  FinancialAsset,
  StandardFinancialAssetOutput,
} from '@app/shared/grapql/graphql-types/financial-assets.graphql-type';
import { QueryRef } from 'apollo-angular';
import { InformationUnit } from '@app/shared/models';
import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';
import { FinancialAssetsSidebarNgComponent } from './financial-assets-sidebar-ng/financial-assets-sidebar-ng.component';

@UntilDestroy()
@Component({
  selector: 'do-financial-assets',
  templateUrl: './financial-assets.component.html',
  styleUrls: [
    './financial-assets.component.scss',
    '../../../../projects/teal-ui/src/lib/button/button.component.scss',
  ],
})
export class FinancialAssetsComponent implements OnInit {
  @ViewChild(FinancialAssetsSidebarNgComponent) sidebar: FinancialAssetsSidebarNgComponent;

  public sidebarActivated = signal<boolean>(false);

  public informationUnits = signal<InformationUnit[]>([]);

  public financialAssets = signal<FinancialAsset[]>([]);

  public isLoadingFinancialAssets = signal<boolean>(true);

  public canBeSetToActive = signal<boolean>(true);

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

  public sidebarIsVisible = signal<boolean>(false);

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
          this.financialAssets.set(
            edges.map((edge) => ({
              ...edge.node,
              assetCategory: this.financialAssetsService.getAssetCategory(edge.node),
            })),
          );
        });
    } else {
      this.initFinancialAssets();
    }
  }

  public loadAssetsOnRouteChange(): void {
    effect(
      () => {
        this.route.queryParams.pipe(untilDestroyed(this)).subscribe((params) => {
          const { assetId, focusField } = params;
          if (assetId && focusField && this.financialAssets().length > 0) {
            const asset = this.financialAssets().find((item) => item.id === assetId);
            if (asset) {
              setTimeout(() => {
                this.focusField.set(focusField);
                this.selectAsset(asset);
              });
            }
          }
        });
      },
      { allowSignalWrites: true, injector: this.injector },
    );
  }

  constructor(
    private financialAssetFacadeService: FinancialAssetsFacadeService,
    private financialAssetsService: FinancialAssetsGraphqlService,
    private confirmDialogService: ConfirmDialogService,
    private router: Router,
    private route: ActivatedRoute,
    private translateService: TranslateService,
    private injector: Injector,
  ) {}

  ngOnInit(): void {
    this.initFinancialAssets();
    this.loadAssetsOnRouteChange();
    this.router.events
      .pipe(
        untilDestroyed(this),
        filter((ev) => ev instanceof NavigationEnd),
      )
      .subscribe(() => {
        const currentRoute = this.router.url;
        if (currentRoute.includes(routesList.financialAssetsArchive)) {
          this.activeTab.set(routesList.financialAssetsArchive);
        } else {
          this.activeTab.set(routesList.financialAssetsActive);
        }
        this.switchTabs();
      });
  }

  public financialAssetTrackBy(id: number) {
    return id;
  }

  public setSidebarIsVisible(value: boolean): void {
    this.sidebarIsVisible.set(value);
  }

  public openCreateAssetFlow(): void {
    this.sidebarIsVisible.set(true);
    this.sidebar.toggleCreateAssetFlow();
  }

  public setCanBeSetToActive(value: boolean): void {
    this.canBeSetToActive.set(value);
    if (value && this.queuedAsset()) {
      this.selectAsset(this.queuedAsset());
      this.queuedAsset.set(null);
    }
  }

  public refetchFinancialAssets(asset?: StandardFinancialAssetOutput): void {
    this.isLoadingFinancialAssets.set(true);
    this.getAllFinancialAssets()
      .refetch()
      .then((res) => {
        const { edges } = res.data.financialAssets;
        this.financialAssets.set(
          edges.map((edge) => ({
            ...edge.node,
            assetCategory: this.financialAssetsService.getAssetCategory(edge.node),
          })),
        );
        if (asset) {
          const assetToSelect = this.financialAssets().find((item) => item.id === asset.id);
          if (assetToSelect) {
            this.queuedAsset.set(assetToSelect);
          }
        }
        this.isLoadingFinancialAssets.set(false);
      });
  }

  public initFinancialAssets(): void {
    this.isLoadingFinancialAssets.set(true);
    this.getAllFinancialAssets()
      .valueChanges.pipe(
        untilDestroyed(this),
        catchError((error) => {
          console.error(error);
          this.isLoadingFinancialAssets.set(false);
          return of({ data: { financialAssets: { edges: [] } } });
        }),
      )
      .subscribe((res) => {
        this.financialAssets.set(
          res?.data?.financialAssets?.edges?.map((edge) => ({
            ...edge.node,
            assetCategory: this.financialAssetsService.getAssetCategory(edge.node),
          })) ?? [],
        );
        this.sidebarIsVisible.set(!(this.financialAssets().length === 0));
        this.isLoadingFinancialAssets.set(false);
      });
  }

  public getAllFinancialAssets(): QueryRef<{
    financialAssets: FinancialAssetConnection;
  }> {
    return this.financialAssetsService.getFinancialAssetsQueryRef({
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

  public tabChange(ev): void {
    this.router.navigate([routesList.financialAssets, this.financialAssetTabs[ev.index].route]);
  }

  public clearFocusField(): void {
    this.focusField.set(null);
  }

  /** public selectAsset(financialAsset: StandardFinancialAssetOutput | null): void {
    if (financialAsset !== null) {
      const selectedAsset = this.financialAssets().find((item) => item.id === financialAsset.id);

      if (!this.activeFinancialAsset()) {
        this.activeFinancialAsset.set(selectedAsset);
      } else if (selectedAsset === this.queuedAsset() && !this.canBeSetToActive()) {
        this.queuedAsset.set(null);
        setTimeout(() => this.queuedAsset.set(selectedAsset), 0);
      } else if (this.canBeSetToActive() || this.queuedAsset() === this.activeFinancialAsset()) {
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
  } */

  public selectAsset(financialAsset: StandardFinancialAssetOutput | null): void {
    if (financialAsset !== null) {
      const selectedAsset = this.financialAssets().find((item) => item.id === financialAsset.id);

      if (!this.activeFinancialAsset()) {
        this.activeFinancialAsset.set(selectedAsset);
      } else if (this.activeFinancialAsset() && this.canBeSetToActive()) {
        this.activeFinancialAsset.set(selectedAsset);
      } else if (this.activeFinancialAsset() && !this.canBeSetToActive()) {
        this.queuedAsset.set(selectedAsset);
      }
    } else {
      this.activeFinancialAsset.set(null);
      this.queuedAsset.set(null);
    }
  }

  public selectSavedAsset(event: {
    asset: StandardFinancialAssetOutput;
    updateFinancialAssetsWithAttachments: boolean;
  }): void {
    if (event.updateFinancialAssetsWithAttachments) {
      this.refetchFinancialAssets(event.asset);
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
    this.getAllFinancialAssets().refetch();
  }
}
