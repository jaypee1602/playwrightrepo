import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApolloQueryResult } from '@apollo/client/core/types';
import { routesList } from '@app/shared/constants';
import { PageType } from '@app/shared/grapql/graphql-types';
import {
  FinancialAsset,
  FinancialAssetConnection,
} from '@app/shared/grapql/graphql-types/financial-assets.graphql-type';
import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';
import { FinancialAssetsGraphqlService } from '@app/shared/services/graphql/financial-assets.graphql.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { QueryRef } from 'apollo-angular';
import { catchError, of } from 'rxjs';

@UntilDestroy()
@Component({
  selector: 'do-financial-assets-wrapper',
  templateUrl: './financial-assets-wrapper.component.html',
  styleUrls: ['./financial-assets-wrapper.component.scss'],
})
export class FinancialAssetsWrapperComponent implements OnInit {
  public isLoadingFinancialAssets = signal<boolean>(false);

  public financialAssets = signal<FinancialAsset[]>([]);

  constructor(
    private financialAssetsGqlService: FinancialAssetsGraphqlService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  public ngOnInit(): void {
    this.initFinancialAssets();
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
        const { edges } = res?.data?.financialAssets ?? {};
        const assets =
          edges?.map((edge) => ({
            ...edge.node,
            assetCategory: this.financialAssetsGqlService.getAssetCategory(edge.node),
          })) ?? [];
        if (assets.length > 0) {
          this.financialAssets.set(assets);
        }
        this.isLoadingFinancialAssets.set(false);
      });
  }

  public getAllFinancialAssets(): QueryRef<{
    financialAssets: FinancialAssetConnection;
  }> {
    return this.financialAssetsGqlService.getFinancialAssets({
      unitId: null,
      archived: false,
      orderBy: 'ID',
      pageContext: {
        pageSize: 1000,
        pageType: PageType.Next,
        pageOrder: PageOrder.Ascending,
        cursor: null,
      },
    });
  }

  public returnBackToRefObjectInfo(): void {
    const refObjectId = this.route.snapshot.paramMap.get('id');
    this.router.navigate([routesList.dashboard, refObjectId]);
  }
}
