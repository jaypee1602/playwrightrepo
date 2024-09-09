import { Injectable } from '@angular/core';
import { PageType } from '@app/shared/grapql/graphql-types';
import {
  WealthReport,
  WealthReportSearchInput,
} from '@app/shared/grapql/graphql-types/reporting.graphql-type';
import { CREATE_WEALTH_REPORT_MUTATION, WEALTH_REPORT_URL, WEALTH_REPORTS } from '@app/shared/grapql';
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

  getWealthReportUrl(input: string): Observable<string> {
    return this.apollo
      .watchQuery<{ wealthReportUrl: string }>({
        query: WEALTH_REPORT_URL,
        variables: {
          input,
        },
      })
      .valueChanges.pipe(map((result) => result.data.wealthReportUrl || ''));
  }

  createWealthReport(input) {
    return this.apollo.mutate({
      mutation: CREATE_WEALTH_REPORT_MUTATION,
      variables: {
        input,
      },
    });
  }
}
