import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';
import { map } from 'rxjs/operators';

import { Account, DocumentCounts } from '@app/shared/models';
import { LocalStoreService } from '@app/shared/services/local/local-store.service';
import { Apollo, QueryRef } from 'apollo-angular';
import { DOCUMENT_COUNTS } from '@app/shared/grapql/graphql-queries';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class GeneralApiService {
  closeCostCenterPopUp = new Subject<boolean>();

  constructor(
    private http: HttpClient,
    private storeService: LocalStoreService,
    private apollo: Apollo,
  ) {}

  getFileDataStreamUrl(id: string | number): string {
    return `${environment.api().filesApi}/${id}/download?auth_token=${this.storeService.retrieve()}`;
  }

  getDocumentCounts(): QueryRef<{
    documentCounts: DocumentCounts;
  }> {
    return this.apollo.watchQuery<{
      documentCounts: DocumentCounts;
    }>({
      query: DOCUMENT_COUNTS,
    });
  }

  getFilePreviewUrl(id: string | number): Observable<{
    fileId: string;
    fileURL: string;
  }> {
    return this.http.get<{
      fileId: string;
      fileURL: string;
    }>(`${environment.api().filesApi}/${id}/url`);
  }

  downloadXml(url: string, filename: string) {
    this.http.get(url, { responseType: 'text' }).subscribe((data) => {
      const blob = new Blob([data], { type: 'application/xml' });
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.download = filename;
      link.click();
      window.URL.revokeObjectURL(link.href);
    });
  }

  getCommonBookingAccounts(): Observable<{ accounts: Account[] }> {
    return this.http
      .get(`${environment.api().accountsApi}`)
      .pipe(map((data: { accounts: Account[] }) => data));
  }
}
