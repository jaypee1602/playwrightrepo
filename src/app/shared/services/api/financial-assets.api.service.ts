import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FinancialAsset, FinancialAssetsBatchIds } from '@app/shared/models';
import { Observable, zip } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class FinancialAssetsApiService {
  constructor(private http: HttpClient) {}

  fetchFinancialAssets(refObjectId?: number, archived = false): Observable<FinancialAsset[]> {
    let params = new HttpParams();
    params = params.set('archived', archived.toString());

    if (refObjectId) {
      params = params.set('refObjectId', refObjectId.toString());
    }

    return this.http
      .get(`${environment.api().financialAssetsApi}`, { params })
      .pipe(map((data: { financialAssets: FinancialAsset[] }) => data.financialAssets));
  }

  uploadProfilePicture(file: File | Blob, financialAssetId: number, name: string) {
    const fd = new FormData();

    fd.append('source', 'WEB_UPLOAD');
    fd.append('image', file, name);

    Array.from((fd as any).entries() as [string, any][]).forEach((pair) => {
      console.log(`${pair[0]}: ${pair[1]}`);
    });

    return this.http
      .put(`${environment.api().financialAssetsApi}/${financialAssetId}/upload-image`, fd)
      .pipe(shareReplay(1));
  }

  createFinancialAsset(financialAsset: FinancialAsset, refObjectId: number): Observable<FinancialAsset> {
    const params = new HttpParams().set('refObjectId', `${refObjectId}`);

    return this.http
      .post(`${environment.api().financialAssetsApi}`, financialAsset, { params })
      .pipe(map((data: { financialAsset: FinancialAsset }) => data.financialAsset));
  }

  updateFinancialAsset(
    financialAsset: FinancialAsset,
    refObjectId: number,
    financialAssetId: number,
  ): Observable<FinancialAsset> {
    const params = new HttpParams().set('refObjectId', `${refObjectId}`);

    return this.http
      .put(`${environment.api().financialAssetsApi}/${financialAssetId}`, financialAsset, { params })
      .pipe(map((data: { financialAsset: FinancialAsset }) => data.financialAsset));
  }

  fetchBatchFinancialAssets(batchIds: FinancialAssetsBatchIds[]): Observable<FinancialAsset[]> {
    const assets = batchIds.map(({ refObjectId, financialAssetId }) =>
      this.fetchSingleFinancialAsset(refObjectId, financialAssetId),
    );

    return zip(...assets);
  }

  fetchSingleFinancialAsset(refObjectId: number, financialAssetId: number): Observable<FinancialAsset> {
    let params = new HttpParams();
    if (refObjectId) {
      params = params.set('refObjectId', refObjectId.toString());
    }

    return this.http
      .get(`${environment.api().financialAssetsApi}/${financialAssetId}`, { params })
      .pipe(map((data: { financialAsset: FinancialAsset }) => data.financialAsset));
  }

  archiveFinancialAsset(financialAssetId: number): Observable<FinancialAsset> {
    return this.http
      .delete(`${environment.api().financialAssetsApi}/${financialAssetId}`)
      .pipe(map((data: { financialAsset: FinancialAsset }) => data.financialAsset));
  }

  deleteFinancialAssetImage(financialAssetId: number): Observable<FinancialAsset> {
    return this.http
      .delete(`${environment.api().financialAssetsApi}/${financialAssetId}/delete-image`)
      .pipe(map((data: { financialAsset: FinancialAsset }) => data.financialAsset));
  }
}
