import { Injectable } from '@angular/core';
import {
  CreatePaymentInstanceInput,
  DEFAULT_PAGE_SIZE,
  GroupedPaymentInstance,
  PageType,
  PaymentInstanceConnection,
  PaymentInstanceConnectionNew,
  PaymentInstanceGraphql,
  PaymentInstanceOrderBy,
  PaymentInstanceStatus,
  UpdatePaymentInstanceInput,
} from '@app/shared/grapql/graphql-types';
import { InfoUnitStatusString, PaymentsTableFilter } from '@app/shared/models';
import { Apollo, QueryRef } from 'apollo-angular';
import { map, Observable } from 'rxjs';
import { Sort } from '@angular/material/sort';
import { PageOrderMate } from '@app/shared/grapql/graphql-types/general.type.type';
import {
  CHANGE_REVIEW_STATUS_MUTATION,
  PAYMENT_INSTANCES_QUERY,
  PAYMENT_INSTANCE_MONTH,
  UPDATE_PAYMENT_INSTANCE,
  CREATE_PAYMENT_INSTANCE,
} from '@app/shared/grapql/graphql-queries/payment-instances.query';
import type { MutationResult } from 'apollo-angular/types';

@Injectable({
  providedIn: 'root',
})
export class PaymentInstanceGraphqlService {
  private paymentInstanceQueryRef: QueryRef<{ paymentInstances: PaymentInstanceConnection }>;

  private saveRefObjectId: number = null;

  private savedCursor: string = null;

  private currentPage = 0;

  private pageSize = DEFAULT_PAGE_SIZE;

  private saveCursorsHistory = new Map();

  private sortData: Sort;

  private paymentFilters: PaymentsTableFilter;

  private paymentPageQueries: {
    dueDate: string;
    query: QueryRef<{ paymentInstances: PaymentInstanceConnectionNew }>;
  }[] = [];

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
        category: this.paymentFilters?.categoryIds.length ? this.paymentFilters?.categoryIds : null,
        partnerId: this.paymentFilters?.partnerIds.length ? this.paymentFilters?.partnerIds : null,
        orderBy: this.sortData?.active,
        pageContext: {
          cursor: this.savedCursor,
          pageType: PageType.Next,
          pageOrder: PageOrderMate[this.sortData?.direction],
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
    minDueDate?: string,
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
          minDueDate,
          minStatus: InfoUnitStatusString.PAID,
          maxStatus: InfoUnitStatusString.PARTIALLY_MATCHED,
          orderBy: sortData?.active,
          category: paymentFilters?.categoryIds.length ? paymentFilters?.categoryIds : null,
          partnerId: paymentFilters?.partnerIds.length ? paymentFilters?.partnerIds : null,
          pageContext: {
            pageSize: this.pageSize,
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
        query: PAYMENT_INSTANCE_MONTH,
        variables: params,
      })
      .valueChanges.pipe(map((result) => result?.data.paymentInstanceMonths));
  }

  public getPaymentInstances(params: {
    pageContext: { cursor: string; pageType: PageType; pageOrder?: PageOrderMate; pageSize: number };
    maxStatus?: PaymentInstanceStatus;
    dueDate?: string;
    unitId?: string;
    orderBy?: PaymentInstanceOrderBy;
    minStatus?: PaymentInstanceStatus;
    documentId?: string;
  }): Observable<{ paymentInstances: PaymentInstanceConnectionNew }> {
    const query = this.apollo.watchQuery<{
      paymentInstances: PaymentInstanceConnectionNew;
    }>({
      useInitialLoading: true,
      errorPolicy: 'ignore',
      fetchPolicy: 'no-cache',
      query: PAYMENT_INSTANCES_QUERY,
      variables: {
        input: params,
      },
    });
    this.paymentPageQueries.push({
      dueDate: params.dueDate,
      query,
    });
    return query.valueChanges.pipe(map((result) => result.data));
  }

  fetchPaymentPageQueries(group?: GroupedPaymentInstance, goBack = false): void {
    if (group?.date) {
      // if user delete the last item on the page, we need to go back to the previous page
      const query = this.paymentPageQueries.find((item) => item.dueDate === group.date)?.query;
      const { variables } = query;
      query.refetch({
        input: {
          ...variables.input,
          pageContext: {
            ...variables.input.pageContext,
            cursor: goBack
              ? group?.historyCursor[group.historyCursor.length - 2]
              : variables.input.pageContext.cursor,
          },
        },
      });
    } else {
      this.paymentPageQueries.forEach((item) => item.query.refetch());
    }
  }

  clearPaymentPageQueries(): void {
    this.paymentPageQueries = [];
  }

  updateSortData(sortData: Sort) {
    this.sortData = sortData;
  }

  updatePaymentInstanceFilter(paymentFilters: PaymentsTableFilter) {
    this.paymentFilters = paymentFilters;
  }

  updatePaymentInstance(
    input: UpdatePaymentInstanceInput,
  ): Observable<MutationResult<{ updatePaymentInstance: PaymentInstanceGraphql }>> {
    return this.apollo.mutate<{
      updatePaymentInstance: PaymentInstanceGraphql;
    }>({
      mutation: UPDATE_PAYMENT_INSTANCE,
      variables: {
        input,
      },
    });
  }

  createPaymentInstance(
    input: CreatePaymentInstanceInput,
  ): Observable<MutationResult<{ createPaymentInstance: PaymentInstanceGraphql }>> {
    return this.apollo.mutate<{
      createPaymentInstance: PaymentInstanceGraphql;
    }>({
      mutation: CREATE_PAYMENT_INSTANCE,
      variables: {
        input,
      },
    });
  }
}
