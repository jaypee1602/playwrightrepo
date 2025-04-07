import { Injectable } from '@angular/core';
import { Observable, zip } from 'rxjs';
import {
  Account,
  AccountAmountsCalculation,
  AccountTotalsDescriptor,
  CostCenter,
  CostCentersData,
  ImportContainer,
  ImportData,
  ImportMapping,
  JournalEntryExportContainer,
  RefObject,
  RefObjectAssetsCalculation,
  RefObjectEarningsCalculation,
  RefObjectsAmountsCalculation,
  TotalsDescriptor,
} from '@app/shared/models';
import { HttpClient, HttpHeaders, HttpParams, HttpResponse } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { RefObjectAmountTypes } from '@app/features/dashboard/dashboard.constants';
import { environment } from '../../../../environments/environment';

interface DeleteResponse {
  message: string;
  errors: string[];
}

@Injectable({
  providedIn: 'root',
})
export class RefObjectsApiService {
  constructor(private http: HttpClient) {}

  getBatchTotalAmountAccounts(
    refObjectIds: number[],
    startDate?: string,
    endDate?: string,
    provideMonthAmounts?: boolean,
  ): Observable<{ refObjectId: number; accountAmountsCalculation: AccountAmountsCalculation }[]> {
    const ids = [...refObjectIds].map((refObjectId) =>
      this.getAccountAmountsWithRefObjectIds(refObjectId, startDate, endDate, provideMonthAmounts),
    );
    return zip(...ids);
  }

  getAccountAmountsWithRefObjectIds(
    refObjectId: number,
    startDate?: string,
    endDate?: string,
    provideMonthAmounts?: boolean,
  ): Observable<{ refObjectId: number; accountAmountsCalculation: AccountAmountsCalculation }> {
    let params = new HttpParams();
    if (startDate) {
      params = params.set('startDate', startDate);
    }
    if (endDate) {
      params = params.set('endDate', endDate);
    }
    if (provideMonthAmounts) {
      params = params.set('provideMonthAmounts', 'true');
    }
    return this.http
      .get(`${environment.api().refObjectsApi}/${refObjectId}/accounts/amounts`, { params })
      .pipe(
        map((data: { accountAmountsCalculation: AccountAmountsCalculation }) => ({
          refObjectId,
          accountAmountsCalculation: data.accountAmountsCalculation,
        })),
      );
  }

  getJournalEntryExportCsvZipString(
    refObjectId: number,
    exportContainerId: number,
    includeDocuments: boolean,
  ): Observable<{ body: string; filename: string; blob: Blob }> {
    const apiUrl = `${
      environment.api().refObjectsApi
    }/${refObjectId}/journalEntryExportContainers/download/${exportContainerId}`;
    if (includeDocuments) {
      return this.getZipString(apiUrl, refObjectId);
    }
    return this.getCsvString(apiUrl, refObjectId);
  }

  getJournalEntryExportContainers(refObjectId: number): Observable<JournalEntryExportContainer[]> {
    return this.http
      .get<{
        exportContainers: JournalEntryExportContainer[];
      }>(`${environment.api().refObjectsApi}/${refObjectId}/journalEntryExportContainers`)
      .pipe(map((data: { exportContainers: JournalEntryExportContainer[] }) => data.exportContainers));
  }

  createJournalEntryExportContainer(
    refObjectId: number,
    yearMonth: string,
  ): Observable<JournalEntryExportContainer> {
    const params = new HttpParams().set('yearMonth', yearMonth);

    return this.http
      .post<{
        exportContainer: JournalEntryExportContainer;
      }>(`${environment.api().refObjectsApi}/${refObjectId}/journalEntryExportContainers`, null, { params })
      .pipe(map((data: { exportContainer: JournalEntryExportContainer }) => data.exportContainer));
  }

  createRefObject(refObject: RefObject): Observable<RefObject> {
    return this.http
      .post(environment.api().refObjectsApi, refObject)
      .pipe(map((data: { refObject: RefObject }) => data.refObject));
  }

  getAllRefObjects(): Observable<RefObject[]> {
    return this.http
      .get(environment.api().refObjectsApi)
      .pipe(map((data: { refObjects: RefObject[] }) => data.refObjects));
  }

  updateRefObject(refObject: RefObject): Observable<RefObject> {
    return this.http
      .put(`${environment.api().refObjectsApi}/${refObject.id}`, refObject)
      .pipe(map((data: { refObject: RefObject }) => data.refObject));
  }

  deleteRefObject(refObjectId: number): Observable<RefObject> {
    return this.http.delete(`${environment.api().refObjectsApi}/${refObjectId}`);
  }

  updateRefObjects(refObjects: RefObject[]): Observable<RefObject[]> {
    return this.http
      .put(environment.api().refObjectsApi, refObjects)
      .pipe(map((data: { refObjects: RefObject[] }) => data.refObjects));
  }

  saveBatchRefObjects(
    refObjects: RefObject[],
  ): Observable<[RefObject, RefObject[]] | RefObject[] | RefObject> {
    const refObjectForCreate = refObjects.find((item) => !item.id);
    const refObjectsForUpdate = refObjects.filter((item) => item.id);
    if (refObjectForCreate && !refObjectsForUpdate.length) {
      return this.createRefObject(refObjectForCreate);
    }
    if (!refObjectForCreate && refObjectsForUpdate.length) {
      return this.updateRefObjects(refObjectsForUpdate);
    }
    return zip(this.createRefObject(refObjectForCreate), this.updateRefObjects(refObjectsForUpdate));
  }

  getAccountAmounts(
    refObjectId: number,
    startDate?: string,
    endDate?: string,
    accountType?: string,
  ): Observable<AccountAmountsCalculation> {
    let params = new HttpParams();
    if (startDate) {
      params = params.set('startDate', startDate);
    }
    if (endDate) {
      params = params.set('endDate', endDate);
    }
    if (accountType) {
      params = params.set('accountType', accountType.toUpperCase());
    }
    params = params.set('provideMonthAmounts', 'true');
    return this.http
      .get(`${environment.api().refObjectsApi}/${refObjectId}/accounts/amounts`, { params })
      .pipe(
        map(
          (data: { accountAmountsCalculation: AccountAmountsCalculation }) => data.accountAmountsCalculation,
        ),
      );
  }

  getAccountCategoriesAmounts(
    refObjectId: number,
    startDate?: string,
    endDate?: string,
  ): Observable<AccountTotalsDescriptor[]> {
    let params = new HttpParams();
    if (startDate) {
      params = params.set('startDate', startDate);
    }
    if (endDate) {
      params = params.set('endDate', endDate);
    }
    params = params.set('provideMonthAmounts', 'true');
    return this.http
      .get(`${environment.api().refObjectsApi}/${refObjectId}/accountCategories/amounts`, { params })
      .pipe(map((data: { amountCalculations: TotalsDescriptor[] }) => data.amountCalculations));
  }

  getGuvAmounts(refObjectId: number, startDate?: string, endDate?: string): Observable<TotalsDescriptor> {
    let params = new HttpParams();
    if (startDate) {
      params = params.set('startDate', startDate);
    }
    if (endDate) {
      params = params.set('endDate', endDate);
    }
    params = params.set('provideMonthAmounts', 'true');
    return this.http
      .get(`${environment.api().refObjectsApi}/${refObjectId}/accountCategories/guvAmounts`, { params })
      .pipe(map((data: { amountCalculation: TotalsDescriptor }) => data.amountCalculation));
  }

  getAccountsByRefObjectId(refObjectId: number): Observable<{ accounts: Account[] }> {
    return this.http
      .get(`${environment.api().refObjectsApi}/${refObjectId}/accounts`)
      .pipe(map((data: { accounts: Account[] }) => data));
  }

  getAllCostCenters(
    refObjectId: number,
    showFinancialAssetsCostCenters = false,
  ): Observable<CostCentersData> {
    let params = new HttpParams();
    if (showFinancialAssetsCostCenters) {
      params = params.set('showFinancialAssetsCostCenters', showFinancialAssetsCostCenters);
    }
    return this.http.get<CostCentersData>(`${environment.api().refObjectsApi}/${refObjectId}/costCenters`, {
      params,
    });
  }

  upsertCostCenter(refObjectId: number, costCenter: CostCenter): Observable<CostCenter> {
    return costCenter.id
      ? this.updateCostCenter(refObjectId, costCenter)
      : this.createCostCenter(refObjectId, costCenter);
  }

  createCostCenter(refObjectId: number, costCenter: CostCenter): Observable<CostCenter> {
    return this.http
      .post(`${environment.api().refObjectsApi}/${refObjectId}/costCenters`, costCenter)
      .pipe(map((data: { costCenter: CostCenter }) => data.costCenter));
  }

  updateCostCenter(refObjectId: number, costCenter: CostCenter): Observable<CostCenter> {
    return this.http
      .put(`${environment.api().refObjectsApi}/${refObjectId}/costCenters/${costCenter.id}`, costCenter)
      .pipe(map((data: { costCenter: CostCenter }) => data.costCenter));
  }

  deleteCostCenter(refObjectId: number, costCenterId: number): Observable<Partial<CostCenter>> {
    return this.http.delete(`${environment.api().refObjectsApi}/${refObjectId}/costCenters/${costCenterId}`);
  }

  getImportMappingsByRefObjectId(refObjectId: number): Observable<ImportMapping[]> {
    return this.http
      .get(`${environment.api().refObjectsApi}/${refObjectId}/importMappings`)
      .pipe(map((data: { importMappings: ImportMapping[] }) => data.importMappings));
  }

  createImportMapping(importMapping: Partial<ImportMapping>): Observable<ImportMapping> {
    const { refObjectId } = importMapping;
    return this.http
      .post(`${environment.api().refObjectsApi}/${refObjectId}/importMappings`, importMapping)
      .pipe(map((data: { importMapping: ImportMapping }) => data.importMapping));
  }

  deleteImportMapping(importMappingId: number, refObjectId: number): Observable<DeleteResponse> {
    return this.http.delete<DeleteResponse>(
      `${environment.api().refObjectsApi}/${refObjectId}/importMappings/${importMappingId}`,
    );
  }

  getImportContainers(refObjectId: number): Observable<ImportContainer[]> {
    return this.http
      .get(`${environment.api().refObjectsApi}/${refObjectId}/journalEntryImportContainers`)
      .pipe(map((data: { importContainers: ImportContainer[] }) => data.importContainers));
  }

  createImportContainer(
    refObjectId: number,
    importMappingId: number,
    s3FileId: number,
    serviceDateStart: string,
    serviceDateEnd: string,
    name: string,
  ): Observable<ImportContainer> {
    return this.http
      .post(`${environment.api().refObjectsApi}/${refObjectId}/journalEntryImportContainers`, {
        importMappingId,
        s3FileId,
        serviceDateStart,
        serviceDateEnd,
        name,
      })
      .pipe(map((data: { importContainer: ImportContainer }) => data.importContainer));
  }

  deleteImportContainer(importContainerId: number, refObjectId: number): Observable<ImportContainer> {
    return this.http.delete(
      `${environment.api().refObjectsApi}/${refObjectId}/journalEntryImportContainers/${importContainerId}`,
    );
  }

  getJournalEntryImportCsvString(
    refObjectId: number,
    importContainerId: number,
  ): Observable<{ body: string; filename: string; blob: Blob }> {
    const apiUrl = `${
      environment.api().refObjectsApi
    }/${refObjectId}/journalEntryImportContainers/download/${importContainerId}`;
    return this.getCsvString(apiUrl, refObjectId);
  }

  getZipString(apiUrl: string, refObjectId: number) {
    let params = new HttpParams();
    params = params.set('refObjectId', `${refObjectId}`);
    params = params.set('includeDocuments', true);
    return this.http
      .get(apiUrl, {
        params,
        observe: 'response',
        responseType: 'blob',
      })
      .pipe(
        map((res) => {
          return {
            body: undefined,
            filename: res.headers.get('content-disposition').split('filename=')[1],
            blob: res.body,
          };
        }),
      );
  }

  getCsvString(
    apiUrl: string,
    refObjectId: number,
  ): Observable<{ body: string; filename: string; blob: Blob }> {
    let params = new HttpParams();
    params = params.set('refObjectId', `${refObjectId}`);
    params = params.set('includeDocuments', false);
    const headers = new HttpHeaders().set('Content-Type', 'text/plain; charset=utf-8');
    return this.http
      .get<string>(apiUrl, {
        params,
        headers,
        observe: 'response',
        responseType: 'text' as 'json',
      })
      .pipe(
        map((response: HttpResponse<string>) => {
          const [filenameHeaderString] = response.headers
            .get('content-disposition')
            .split(';')
            .filter((header) => header.includes('filename'));
          const filename = filenameHeaderString?.split('=')[1];

          return { filename, body: response.body, blob: undefined };
        }),
      );
  }

  prepareImportContainers(refObjectId: number, file: File): Observable<ImportData> {
    const fd = new FormData();
    if (file) {
      fd.append('file', file);
    }
    return this.http
      .post(`${environment.api().refObjectsApi}/${refObjectId}/journalEntryImportContainers/prepare`, fd)
      .pipe(map((data: { importData: ImportData }) => data.importData));
  }

  public getRefObjectsAmountsCalculation(
    endDate: string,
    startDate: string,
    refObjectAmountTypes: RefObjectAmountTypes,
    refObjectId?,
  ): Observable<{
    refObjectsAmountsCalculation?: RefObjectsAmountsCalculation[];
    refObjectAmountsCalculation?: RefObjectsAmountsCalculation;
  }> {
    let params = new HttpParams();
    if (startDate) {
      params = params.set('startDate', startDate);
    }
    if (endDate) {
      params = params.set('endDate', endDate);
    }
    if (refObjectAmountTypes) {
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      Array.isArray(refObjectAmountTypes)
        ? (params = params.append('refObjectAmountTypes', refObjectAmountTypes.join(', ')))
        : (params = params.set('refObjectAmountTypes', refObjectAmountTypes));
    }
    const amountsByTypeUrl = refObjectId ? `${refObjectId}/amounts` : 'amounts';
    return this.http.get<{
      refObjectsAmountsCalculation?: RefObjectsAmountsCalculation[];
      refObjectAmountsCalculation?: RefObjectsAmountsCalculation;
    }>(`${environment.api().refObjectsApi}/${amountsByTypeUrl}`, { params });
  }

  public getRefObjectErningsAmountsCalculation(
    refObjectId: number,
    startDate: string,
    endDate: string,
  ): Observable<RefObjectEarningsCalculation> {
    let params = new HttpParams();
    if (startDate) {
      params = params.set('startDate', startDate);
    }
    if (endDate) {
      params = params.set('endDate', endDate);
    }
    return this.http
      .get(`${environment.api().refObjectsApi}/${refObjectId}/amounts/earnings`, { params })
      .pipe(
        map(
          (data: { refObjectEarningsCalculation: RefObjectEarningsCalculation }) =>
            data.refObjectEarningsCalculation,
        ),
      );
  }

  public getRefObjectAssetsAmountsCalculation(
    refObjectId: number,
    startDate: string,
    endDate: string,
  ): Observable<RefObjectAssetsCalculation> {
    let params = new HttpParams();
    if (startDate) {
      params = params.set('startDate', startDate);
    }
    if (endDate) {
      params = params.set('endDate', endDate);
    }
    return this.http
      .get(`${environment.api().refObjectsApi}/${refObjectId}/amounts/assets`, { params })
      .pipe(
        map(
          (data: { refObjectAssetsAmountsCalculation: RefObjectAssetsCalculation }) =>
            data.refObjectAssetsAmountsCalculation,
        ),
      );
  }
}
