import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { WEALT_WIDGETS_QUERY, WEALTH_WIDGET_ORDER_MUTATION } from '@app/shared/grapql/graphql-queries';
import { DashboardSidebar } from '@app/shared/models/dashboard.model';
import { WealthWidget } from '@app/shared/models/wealth-widget.model';
import { Apollo, QueryRef } from 'apollo-angular';
import { map } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class DashboardApiService {
  constructor(
    private http: HttpClient,
    private apollo: Apollo,
  ) {}

  getDashboardSidebarData() {
    return this.http
      .get(`${environment.api().dashboardApi}/widgets/my-tasks`)
      .pipe(map((data: DashboardSidebar) => data?.myTasksWidget));
  }

  getWealthWidgets(): QueryRef<{ wealthWidgets: WealthWidget[] }> {
    return this.apollo.watchQuery<{ wealthWidgets: WealthWidget[] }>({
      query: WEALT_WIDGETS_QUERY,
      fetchPolicy: 'no-cache',
    });
  }

  setWealthWidgetOrder(widgetOrder: string[]) {
    return this.apollo.mutate({
      mutation: WEALTH_WIDGET_ORDER_MUTATION,
      variables: {
        widgetOrder,
      },
    });
  }
}
