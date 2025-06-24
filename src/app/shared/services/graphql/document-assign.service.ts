import { Injectable } from '@angular/core';
import { Apollo, QueryRef } from 'apollo-angular';
import { Observable } from 'rxjs';
import { CREATE_DOCUMENT_ASSIGN } from '@app/shared/grapql/graphql-queries/document-assign.query';
import { Partner } from '@app/shared/grapql/graphql-types';
import type { MutationResult } from 'apollo-angular/types';
import { DocumentAssignType } from '@app/shared/grapql/graphql-types/document-assign.type';
import { DocumentCounts } from '@app/shared/models';
import { DOCUMENT_COUNTS } from '@app/shared/grapql/graphql-queries';
import type { ApolloQueryResult } from '@apollo/client/core';

@Injectable({
  providedIn: 'root',
})
export class DocumentAssignService {
  constructor(private apollo: Apollo) {}

  createDocumentAssign(
    paymentInstanceId: string,
    assignType: DocumentAssignType,
    bookingText: string,
  ): Observable<MutationResult<{ createPartner: Partner }>> {
    return this.apollo.mutate<{
      createPartner: Partner;
    }>({
      mutation: CREATE_DOCUMENT_ASSIGN,
      variables: {
        paymentInstanceId,
        assignType,
        bookingText,
      },
    });
  }

  getDocumentAssignList(): Observable<ApolloQueryResult<any>> {
    return this.apollo.query<{
      documentCounts: DocumentCounts;
    }>({
      query: DOCUMENT_COUNTS,
    });
  }
}
