import { Injectable } from '@angular/core';
import {
  CREATE_WEALTH_REPORT_MUTATION,
  DELETE_WEALTH_REPORT_MUTATION,
  WEALTH_REPORT_URL,
  WEALTH_REPORTS,
} from '@app/shared/grapql';
import {
  WealthReportConnection,
  WealthReportSearchInput,
} from '@app/shared/grapql/graphql-types/reporting.graphql-type';
import { Apollo } from 'apollo-angular';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ReportingGraphqlService {
  constructor(private apollo: Apollo) {}

  getWealthReports(searchInput: Partial<WealthReportSearchInput>): Observable<WealthReportConnection> {
    return this.apollo
      .watchQuery<{ wealthReports: WealthReportConnection }>({
        query: WEALTH_REPORTS,
        variables: {
          searchInput,
        },
      })
      .valueChanges.pipe(map((result) => result.data.wealthReports));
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
      refetchQueries: [
        {
          query: WEALTH_REPORTS,
          variables: {
            searchInput: {
              pageContext: {
                pageSize: 10,
              },
            },
          },
        },
      ],
    });
  }

  deleteWealthReport(input) {
    return this.apollo.mutate({
      mutation: DELETE_WEALTH_REPORT_MUTATION,
      variables: {
        input,
      },
      refetchQueries: [
        {
          query: WEALTH_REPORTS,
          variables: {
            searchInput: {
              pageContext: {
                pageSize: 10,
              },
            },
          },
        },
      ],
    });
  }
}
