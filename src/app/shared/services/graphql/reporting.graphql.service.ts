import { Injectable } from '@angular/core';
import {
  CREATE_WEALTH_REPORT_MUTATION,
  DELETE_WEALTH_REPORT_MUTATION,
  UPDATE_WEALTH_REPORT_MUTATION,
  WEALTH_REPORT,
  WEALTH_REPORT_URL,
  WEALTH_REPORTS,
} from '@app/shared/grapql/graphql-queries';
import {
  WealthReport,
  WealthReportConnection,
  WealthReportSearchInput,
} from '@app/shared/grapql/graphql-types/reporting.graphql-type';
import { Apollo } from 'apollo-angular';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ReportingGraphqlService {
  saveSearchInput = null;

  constructor(private apollo: Apollo) {}

  getWealthReports(searchInput: Partial<WealthReportSearchInput>): Observable<WealthReportConnection> {
    this.saveSearchInput = searchInput;
    return this.apollo
      .watchQuery<{ wealthReports: WealthReportConnection }>({
        query: WEALTH_REPORTS,
        variables: {
          searchInput: this.saveSearchInput,
        },
      })
      .valueChanges.pipe(map((result) => result.data.wealthReports));
  }

  getWealthReport(input: string): Observable<WealthReport> {
    return this.apollo
      .watchQuery<{ wealthReport: WealthReport }>({
        query: WEALTH_REPORT,
        fetchPolicy: 'no-cache',
        variables: {
          input,
        },
      })
      .valueChanges.pipe(map((result) => result.data.wealthReport));
  }

  getWealthReportUrl(input: string): Observable<string> {
    return this.apollo
      .watchQuery<{ wealthReportUrl: string }>({
        query: WEALTH_REPORT_URL,
        fetchPolicy: 'no-cache',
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
            searchInput: this.saveSearchInput,
          },
        },
      ],
    });
  }

  updateWealthReport(input) {
    return this.apollo.mutate({
      mutation: UPDATE_WEALTH_REPORT_MUTATION,
      variables: {
        input,
      },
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
            searchInput: this.saveSearchInput,
          },
        },
      ],
    });
  }
}
