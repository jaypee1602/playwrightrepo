import { Injectable, signal } from '@angular/core';
import {
  CREATE_DOCUMENT_UPLOADED_EMAIL,
  DELETE_DOCUMENT_UPLOADED_EMAIL,
  GET_DOCUMENT_UPLOADED_EMAILS,
  GET_WORKSPACE_EMAIL,
} from '@app/shared/grapql/graphql-queries/email-upload.query';
import { PageInfo } from '@app/shared/grapql/graphql-types';
import {
  DocumentUploadEmail,
  DocumentUploadEmailWhitelistConnection,
} from '@app/shared/grapql/graphql-types/email-upload.type';
import { PageContext } from '@app/shared/grapql/graphql-types/general.type.type';
import { Apollo } from 'apollo-angular';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class EmailUploadGraphqlService {
  private saveSearchInput = signal<{ pageContext: PageContext; orderBy?: string }>(null);

  constructor(private apollo: Apollo) {}

  public getDocumentUploadEmails(
    pageContext: PageContext,
    orderBy: string,
  ): Observable<{ data: DocumentUploadEmail[]; pageInfo: PageInfo }> {
    // for Mathias, just use this version
    this.saveSearchInput.set({ pageContext, orderBy });
    return this.apollo
      .watchQuery<{ getAllDocumentUploadEmails: DocumentUploadEmailWhitelistConnection }>({
        query: GET_DOCUMENT_UPLOADED_EMAILS,
        fetchPolicy: 'network-only',
        variables: {
          input: this.saveSearchInput(),
        },
      })
      .valueChanges.pipe(
        map((result) => {
          return {
            data: result?.data?.getAllDocumentUploadEmails?.edges?.map((edge) => edge.node) || [],
            pageInfo: result?.data?.getAllDocumentUploadEmails?.pageInfo,
          };
        }),
      );
  }

  public createDocumentUploadEmail(email: string): Observable<any> {
    return this.apollo.mutate({
      mutation: CREATE_DOCUMENT_UPLOADED_EMAIL,
      fetchPolicy: 'network-only',
      variables: {
        input: { email },
      },
      refetchQueries: [
        {
          query: GET_DOCUMENT_UPLOADED_EMAILS,
          variables: {
            input: this.saveSearchInput(),
          },
        },
      ],
      awaitRefetchQueries: true,
    });
  }

  public deleteDocumentUploadEmail(email: string): Observable<any> {
    return this.apollo.mutate({
      mutation: DELETE_DOCUMENT_UPLOADED_EMAIL,
      fetchPolicy: 'network-only',
      variables: {
        email,
      },
      refetchQueries: [
        {
          query: GET_DOCUMENT_UPLOADED_EMAILS,
          variables: {
            input: this.saveSearchInput(),
          },
        },
      ],
      awaitRefetchQueries: true,
    });
  }

  public getWorkspaceEmail(): Observable<string> {
    return this.apollo
      .watchQuery<{ getWorkspaceEmail: string }>({
        query: GET_WORKSPACE_EMAIL,
      })
      .valueChanges.pipe(
        map((result) => {
          return result.data.getWorkspaceEmail;
        }),
      );
  }
}
