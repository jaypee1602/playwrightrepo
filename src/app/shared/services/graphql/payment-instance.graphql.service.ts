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

  private saveRefObjectId: string = null;

  private savedCursor: string = null;

  private currentPage = 0;

  private pageSize = DEFAULT_PAGE_SIZE;

  private saveCursorsHistory = new Map();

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
        category: this.paymentFilters?.piCategoryIds?.length ? this.paymentFilters?.piCategoryIds : null,
        partnerId: this.paymentFilters?.piPartnerIds?.length ? this.paymentFilters?.piPartnerIds : null,
        orderBy: this.paymentFilters?.piActive,
        pageContext: {
          cursor: this.savedCursor,
          pageType: PageType.Next,
          pageOrder: PageOrderMate[this.paymentFilters?.piDirection],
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
    paymentFilters?: PaymentsTableFilter,
    minDueDate?: string,
  ): QueryRef<{ paymentInstances: PaymentInstanceConnection }> {
    this.saveRefObjectId = paymentFilters.unitId;

    this.paymentInstanceQueryRef = this.apollo.watchQuery<{
      paymentInstances: PaymentInstanceConnection;
    }>({
      useInitialLoading: true,
      errorPolicy: 'ignore',
      fetchPolicy: 'no-cache',
      query: PAYMENT_INSTANCES_QUERY,
      variables: {
        input: {
          unitId: this.saveRefObjectId,
          minDueDate,
          minStatus: InfoUnitStatusString.PAID,
          maxStatus: InfoUnitStatusString.PARTIALLY_MATCHED,
          orderBy: paymentFilters?.piActive,
          category: paymentFilters?.piCategoryIds?.length ? paymentFilters?.piCategoryIds : null,
          partnerId: paymentFilters?.piPartnerIds?.length ? paymentFilters?.piPartnerIds : null,
          documentInvoiceNumber: paymentFilters?.piDocumentInvoiceNumber || null,
          totalDueMinAmount: +paymentFilters?.piTotalDueAmount || null,
          totalDueMaxAmount: +paymentFilters?.piTotalDueAmount || null,
          pageContext: {
            pageSize: this.pageSize,
            cursor: paymentFilters?.piCursor,
            pageType: paymentFilters.piPageType,
            pageOrder: PageOrderMate[paymentFilters?.piDirection],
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
    const existingQueryIndex = this.paymentPageQueries.findIndex(item => item.dueDate === params.dueDate);
    if (existingQueryIndex !== -1) {
      // Update the existing entry
      this.paymentPageQueries[existingQueryIndex].query = query;
    } else {
      // Push the new entry if no existing one is found
      this.paymentPageQueries.push({
        dueDate: params.dueDate,
        query,
      });
    }
    console.warn(this.paymentPageQueries);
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
