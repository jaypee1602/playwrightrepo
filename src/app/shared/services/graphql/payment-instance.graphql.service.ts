import { Injectable } from '@angular/core';
import {
  DEFAULT_PAGE_SIZE,
  PageType,
  PaymentInstanceConnection,
  PaymentInstanceConnectionNew,
  PaymentInstanceSearchInput,
} from '@app/shared/grapql/graphql-types';
import {
  CHANGE_REVIEW_STATUS_MUTATION,
  PAYMENT_INSTANCES_QUERY,
  PAYMENTINSTANCE_MONTH,
} from '@app/shared/grapql/payment-instances.query';
import { InfoUnitStatusString, PaymentsTableFilter } from '@app/shared/models';
import { Apollo, QueryRef } from 'apollo-angular';
import { JOURNAL_ENTRIES_YEARS } from '@app/shared/grapql/journal-entries.query';
import { map, Observable } from 'rxjs';
import { Sort } from '@angular/material/sort';
import { PageOrderMate } from '@app/shared/grapql/graphql-types/general.type.type';
import { JOURNAL_ENTRIES_YEARS } from '@app/shared/grapql/journal-entries.query';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PaymentInstanceGraphqlService {
  private paymentInstanceQueryRef: QueryRef<{ paymentInstances: PaymentInstanceConnection }>;

  private saveRefObjectId: number = null;

  private savedCursor: string = null;

  private currentPage = 0;

  private saveCursorsHistory = new Map();

  constructor(private apollo: Apollo) {}

  public processCursorState(pageType: PageType, endCursor): void {
    const isFirstLoad = this.currentPage === 0 && !pageType;

    if (isFirstLoad || pageType === PageType.Next) {
      this.currentPage += 1;
      this.saveCursorsHistory.set(this.currentPage, endCursor);
      this.setSavedCursorValue(this.getPreviousPageCursor());
    } else if (pageType === PageType.Previous) {
      this.saveCursorsHistory.delete(this.currentPage);
      this.currentPage -= 1;
      this.setSavedCursorValue(this.getPreviousPageCursor());
    } else if (endCursor !== this.getSavedCursorValue()) {
      this.saveCursorsHistory.set(this.currentPage, endCursor);
    }
  }

  public getPreviousPageCursor(): string {
    return this.currentPage - 1 > 0 ? this.saveCursorsHistory.get(this.currentPage - 1) : null;
  }

  public clearSavedCursorState(): void {
    this.saveCursorsHistory.clear();
    this.currentPage = 0;
  }

  public refetchPaymentInstancesForNotMatched(): void {
    this.paymentInstanceQueryRef?.refetch({
      input: {
        unitId: this.saveRefObjectId,
        minStatus: InfoUnitStatusString.PAID,
        maxStatus: InfoUnitStatusString.PARTIALLY_MATCHED,
        pageContext: {
          cursor: this.savedCursor,
          pageType: PageType.Next,
          pageSize: DEFAULT_PAGE_SIZE,
        },
      },
    });
  }

  public toggleReviewStatus(ids: string[]) {
    return this.apollo.mutate({
      mutation: CHANGE_REVIEW_STATUS_MUTATION,
      variables: {
        ids,
      },
    });
  }

  public getPaymentInstancesPaginationGraphql(
    unitId: number,
    cursor: string = null,
    pageType: PageType = PageType.Next,
    sortData?: Sort,
    paymentFilters?: PaymentsTableFilter,
  ): QueryRef<{ paymentInstances: PaymentInstanceConnection }> {
    this.saveRefObjectId = unitId;

    this.paymentInstanceQueryRef = this.apollo.watchQuery<{
      paymentInstances: PaymentInstanceConnection;
    }>({
      useInitialLoading: true,
      errorPolicy: 'ignore',
      fetchPolicy: 'no-cache',
      query: PAYMENT_INSTANCES_QUERY,
      variables: {
        input: {
          unitId,
          minStatus: InfoUnitStatusString.PAID,
          maxStatus: InfoUnitStatusString.PARTIALLY_MATCHED,
          orderBy: sortData?.active,
          category: paymentFilters?.categoryIds.length ? paymentFilters?.categoryIds : null,
          partnerId: paymentFilters?.partnerIds.length ? paymentFilters?.partnerIds : null,
          pageContext: {
            pageSize: DEFAULT_PAGE_SIZE,
            cursor,
            pageType,
            pageOrder: PageOrderMate[sortData?.direction],
          },
        },
      },
    });

    return this.paymentInstanceQueryRef;
  }

  public clearPaymentInstanceQueryRef(): void {
    this.paymentInstanceQueryRef = null;
  }

  public setSavedCursorValue(value: string = null): void {
    this.savedCursor = value;
  }

  public getSavedCursorValue(): string {
    return this.savedCursor;
  }

  public getYearsMonth(params): Observable<string[]> {
    return this.apollo
      .watchQuery<{ paymentInstanceMonths: string[] }>({
        errorPolicy: 'ignore',
        fetchPolicy: 'no-cache',
        query: PAYMENTINSTANCE_MONTH,
        variables: params,
      })
      .valueChanges.pipe(map((result) => result?.data.paymentInstanceMonths));
  }

  public getPaymentInstances(
    params: PaymentInstanceSearchInput,
  ): Observable<{ paymentInstances: PaymentInstanceConnectionNew }> {
    return this.apollo
      .watchQuery<{
        paymentInstances: PaymentInstanceConnectionNew;
      }>({
        useInitialLoading: true,
        errorPolicy: 'ignore',
        fetchPolicy: 'no-cache',
        query: PAYMENT_INSTANCES_QUERY,
        variables: {
          input: params,
        },
      })
      .valueChanges.pipe(map((result) => result.data));
  }
}
