import { Injectable } from '@angular/core';
import { Apollo, QueryRef } from 'apollo-angular';
import { DocumentCounts } from '@app/shared/models';
import {
  DOCUMENT_COUNTS,
  EN_INVOICE_FROM_DOCUMENT,
  UPDATE_DOCUMENT,
} from '@app/shared/grapql/graphql-queries';
import { DocumentInterface, EN16931Invoice, UpdateDocumentInput } from '@app/shared/grapql/graphql-types';
import type { MutationResult } from 'apollo-angular/types';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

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

  getXMLDocument(documentId: number): Observable<EN16931Invoice> {
    return this.apollo
      .watchQuery<{
        en16931InvoiceDataFromDocument: EN16931Invoice;
      }>({
        query: EN_INVOICE_FROM_DOCUMENT,
        variables: {
          documentId,
        },
      })
      .valueChanges.pipe(map((result) => result.data.en16931InvoiceDataFromDocument));
  }
}
