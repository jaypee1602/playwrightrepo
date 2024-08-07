import { Component, OnInit } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { SecuritiesGraphqlService } from '@app/shared/services/graphql/securities.graphql.service';
import { BankAccountHistoryAggregationInterval } from '@app/shared/grapql/graphql-types/securities.type';
import { PageType } from '@app/shared/grapql/graphql-types';
import { TranslateModule } from '@ngx-translate/core';
import { DepotChartComponent } from '@app/features/bank-accounting/depot/depot-chart/depot-chart.component';
import { DepotSidebarComponent } from '@app/features/bank-accounting/depot/depot-sidebar/depot-sidebar.component';
import { ActivatedRoute, Params, Router, RouterLink } from '@angular/router';
import { AsyncPipe, NgClass, NgIf, NgOptimizedImage } from '@angular/common';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

@UntilDestroy()
@Component({
  standalone: true,
  imports: [
    DepotSidebarComponent,
    TranslateModule,
    DepotChartComponent,
    NgClass,
    NgOptimizedImage,
    AsyncPipe,
    MatButton,
    MatIcon,
    MatProgressSpinner,
    NgIf,
    RouterLink,
  ],
  templateUrl: './depot.component.html',
  styleUrls: ['./depot.component.scss'],
})
export class DepotComponent implements OnInit {
  depots: string[] = ['depot 1', 'depot 2'];

  activeTab = undefined;

  constructor(
    private securitiesGraphqlService: SecuritiesGraphqlService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
  ) {}

  ngOnInit() {
    this.activatedRoute.queryParamMap.subscribe((params) => {
      this.activeTab = params.get('tab') ? params.get('tab') : undefined;
      console.warn(this.activeTab);
    });

    this.securitiesGraphqlService
      .getSecurities({
        accountIds: [],
        pageContext: {
          pageSize: 10,
          pageType: PageType.Next,
          cursor: null,
        },
      })
      .valueChanges.subscribe((res) => {
        console.log(res);
      });

    this.securitiesGraphqlService
      .bankAccountHistoryChart({
        accountIds: [],
        interval: BankAccountHistoryAggregationInterval.YEARS_5,
      })
      .valueChanges.pipe(untilDestroyed(this))
      .subscribe((res) => {
        console.log(res);
      });
  }

  public changeTab(param = undefined) {
    const queryParams: Params = { tab: param };

    this.router.navigate([], {
      relativeTo: this.activatedRoute,
      queryParams,
      queryParamsHandling: 'merge', // remove to replace all query params by provided
    });
  }
}
