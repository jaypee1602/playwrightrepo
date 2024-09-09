import { Injectable } from '@angular/core';
import { PageType } from '@app/shared/grapql/graphql-types';
import {
  WealthReport,
  WealthReportSearchInput,
} from '@app/shared/grapql/graphql-types/reporting.graphql-type';
import { WEALTH_REPORTS } from '@app/shared/grapql/reporting.query';
import { Apollo } from 'apollo-angular';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ReportingGraphqlService {
  constructor(private apollo: Apollo) {}

  getWealthReports(
    searchInput: Partial<WealthReportSearchInput> = {
      pageContext: {
        cursor: null,
        pageType: PageType.Next,
        pageSize: 10,
      },
    },
  ): Observable<WealthReport[]> {
    return this.apollo
      .watchQuery<{ wealthReports: WealthReport[] }>({
        query: WEALTH_REPORTS,
        variables: {
          searchInput,
        },
      })
      .valueChanges.pipe(map((result) => result.data.wealthReports || []));
  }
}
