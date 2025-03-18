import { Injectable } from '@angular/core';
import { Apollo, QueryRef } from 'apollo-angular';
import { DocumentCounts } from '@app/shared/models';
import { DOCUMENT_COUNTS, UPDATE_DOCUMENT } from '@app/shared/grapql/graphql-queries';
import { DocumentInterface, UpdateDocumentInput } from '@app/shared/grapql/graphql-types';
import type { MutationResult } from 'apollo-angular/types';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DocumentGraphqlService {
  constructor(private apollo: Apollo) {}

  getDocumentCounts(): QueryRef<{
    documentCounts: DocumentCounts;
  }> {
    return this.apollo.watchQuery<{
      documentCounts: DocumentCounts;
    }>({
      query: DOCUMENT_COUNTS,
    });
  }

  updateDocument(input: UpdateDocumentInput): Observable<MutationResult<{ document: DocumentInterface }>> {
    return this.apollo.mutate<{
      document: DocumentInterface;
    }>({
      mutation: UPDATE_DOCUMENT,
      variables: {
        input,
      },
    });
  }
}
