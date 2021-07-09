import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { combineLatest, Observable, zip } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  RefObject,
  Category,
  InformationUnit,
  Partner,
  User,
  JournalEntry,
  Account,
  Bank,
  CashBook,
  CashBookTransaction,
  InformationUnitComment,
  UserRights,
  CostCenter,
  UserSettings,
  CostCentersData,
  Payment,
  TotalsDescriptor,
  AccountTotalsDescriptor,
  JournalEntryExportContainer,
  PaymentAccount,
  ImportMapping,
  ImportData,
  ImportContainer,
} from '@app/core/models';
import { StoreService } from '@app/core/services/store.service';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(private http: HttpClient, private storeService: StoreService) {}

  getCategories(): Observable<Category[]> {
    return this.http
      .get<Category>(`${environment.api().informationUnitsApi}/categories`)
      .pipe(map((data: any) => data.categories));
  }

  getInformationUnitsForStatusRange(min?: number, max?: number): Observable<InformationUnit[]> {
    let params = new HttpParams();
    if (min && min.toString()) {
      params = params.set('minStatus', min.toString());
    }
    if (max) {
      params = params.set('maxStatus', max.toString());
    }
    return this.http
      .get<InformationUnit>(environment.api().informationUnitsApi, { params })
      .pipe(map((data: any) => data.informationUnits));
  }

  getInformationUnitById(id) {
    return this.http
      .get<InformationUnit>(`${environment.api().informationUnitsApi}/${id}`)
      .pipe(map((data: any) => data.informationUnit));
  }

  getFileDataStreamUrl(id: string | number) {
    return `${environment.api().filesApi}/${id}/download?auth_token=${this.storeService.retrieve()}`;
  }

  getPartners(): Observable<Partner[]> {
    return this.http.get<Partner[]>(environment.api().partnersApi).pipe(map((data: any) => data.partners));
  }

  upsertPartner(partner): Observable<Partner> {
    return partner.id ? this.updatePartner(partner) : this.createPartner(partner);
  }

  createPartner(partner): Observable<Partner> {
    return this.http
      .post<Partner>(environment.api().partnersApi, partner)
      .pipe(map((data: any) => data.partner));
  }

  updatePartner(partner): Observable<Partner> {
    return this.http
      .put<Partner>(`${environment.api().partnersApi}/${partner.id}`, partner)
      .pipe(map((data: any) => data.partner));
  }

  deletePartner(partnerId: number) {
    return this.http.delete(`${environment.api().partnersApi}/${partnerId}`);
  }

  deleteInfoUnit(infoUnitId: number) {
    return this.http.delete(`${environment.api().informationUnitsApi}/${infoUnitId}`);
  }

  updateInfoUnit(infoUnit: Partial<InformationUnit>): Observable<InformationUnit> {
    const { id, ...fields } = infoUnit;
    return this.http
      .put<InformationUnit>(`${environment.api().informationUnitsApi}/${id}`, fields)
      .pipe(map((data: any) => data.informationUnit));
  }

  commentInfoUnit(infoUnitId: number, comment: string): Observable<InformationUnitComment> {
    return this.http
      .post<{ comment: InformationUnitComment }>(
        `${environment.api().informationUnitsApi}/${infoUnitId}/comments`,
        { comment },
      )
      .pipe(map((data: { comment: InformationUnitComment }) => data.comment));
  }

  deleteInfoUnitComment(infoUnitId: number, commentId: number): Observable<InformationUnitComment> {
    return this.http
      .delete<InformationUnitComment>(
        `${environment.api().informationUnitsApi}/${infoUnitId}/comments/${commentId}`,
      )
      .pipe(map((data: InformationUnitComment) => data));
  }

  getInfoUnitComments(infoUnitId: number): Observable<InformationUnitComment[]> {
    return this.http
      .get<{ comments: InformationUnitComment[] }>(
        `${environment.api().informationUnitsApi}/${infoUnitId}/comments`,
      )
      .pipe(map((data: { comments: InformationUnitComment[] }) => data.comments));
  }

  uploadFile(data: any) {
    const { file, category, refObjectId, subCategory } = data;
    const fd = new FormData();

    fd.append('file', file, file.name);
    fd.append('source', 'Upload');
    if (category) {
      fd.append('category', category);
    }
    if (subCategory) {
      fd.append('subCategory', subCategory);
    }
    if (refObjectId) {
      fd.append('refObjectId', refObjectId);
    }

    return this.http.post(environment.api().filesApi, fd);
  }

  uploadFiles(data: any) {
    const { files } = data;
    const uploads = [...files].map((file) => this.uploadFile({ file, ...data }));
    return zip(...uploads);
  }

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(environment.api().usersApi).pipe(map((data: any) => data.users));
  }

  getBatchUsersRights(users: User[]): Observable<UserRights[]> {
    const requests = [];

    users.forEach((user) => {
      requests.push(this.http.get<UserRights>(`${environment.api().userRightsApi}/${user.id}`));
    });

    return combineLatest<UserRights[]>(requests);
  }

  getBatchTotalAmountAccounts(
    refObjectIds: number[],
    startDate?: string,
    endDate?: string,
    provideMonthAmounts?: boolean,
  ) {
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
  ) {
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
        map((data: { amountCalculations: AccountTotalsDescriptor[] }) => ({
          refObjectId,
          amountCalculations: data.amountCalculations,
        })),
      );
  }

  getJournalEntryExportCsvString(
    refObjectId: number,
    exportContainerId: number,
  ): Observable<{ body: string; filename: string }> {
    const params = new HttpParams().set('refObjectId', `${refObjectId}`);
    const headers = new HttpHeaders().set('Content-Type', 'text/plain; charset=utf-8');
    return this.http
      .get<string>(`${environment.api().journalEntryExportContainers}/download/${exportContainerId}`, {
        params,
        headers,
        observe: 'response',
        responseType: 'text' as 'json',
      })
      .pipe(
        map((response) => {
          const [filenameHeaderString] = response.headers
            .get('content-disposition')
            .split(';')
            .filter((header) => header.includes('filename'));
          const filename = filenameHeaderString?.split('=')[1];

          return { filename, body: response.body };
        }),
      );
  }

  getJournalEntryExportContainers(refObjectId: number) {
    let params = new HttpParams();
    params = params.set('refObjectId', `${refObjectId}`);

    return this.http
      .get<{ exportContainers: JournalEntryExportContainer[] }>(
        environment.api().journalEntryExportContainers,
        { params },
      )
      .pipe(map((data: { exportContainers: JournalEntryExportContainer[] }) => data.exportContainers));
  }

  createJournalEntryExportContainer(refObjectId: number, yearMonth: string) {
    const params = new HttpParams().set('refObjectId', `${refObjectId}`).set('yearMonth', yearMonth);

    return this.http
      .post<{ exportContainer: JournalEntryExportContainer }>(
        environment.api().journalEntryExportContainers,
        null,
        { params },
      )
      .pipe(map((data: { exportContainer: JournalEntryExportContainer }) => data.exportContainer));
  }

  updateBatchUsersRights(usersRights: UserRights[]): Observable<UserRights[]> {
    return this.http
      .put<{ usersRights: UserRights[] }>(environment.api().userRightsApi, usersRights)
      .pipe(map((response) => response.usersRights));
  }

  getUserRights(userId: number) {
    return this.http.get(`${environment.api().userRightsApi}/${userId}`);
  }

  updateUserRights(userRights: UserRights) {
    return this.http.put(`${environment.api().userRightsApi}/${userRights.userId}`, userRights);
  }

  upsertUser(user): Observable<User> {
    return user.id ? this.updateUser(user) : this.createUser(user);
  }

  createUser(user): Observable<User> {
    return this.http.post<User>(environment.api().usersApi, user).pipe(map((data: any) => data.user));
  }

  updateUser(user): Observable<User> {
    return this.http
      .put<User>(`${environment.api().usersApi}/${user.id}`, user)
      .pipe(map((data: any) => data.user));
  }

  deleteUser(userId: number) {
    return this.http.delete(`${environment.api().usersApi}/${userId}`);
  }

  getMyUser(): Observable<User> {
    return this.http.get<User>(`${environment.api().usersApi}/me`).pipe(map((data: any) => data.user));
  }

  createRefObject(refObject): Observable<RefObject> {
    return this.http
      .post<any>(environment.api().refObjectsApi, refObject)
      .pipe(map((data: any) => data.refObject));
  }

  getReferenceObject(refObjectId: number): Observable<any> {
    return this.http.get<any>(`${environment.api().refObjectsApi}/${refObjectId}`);
  }

  getAllRefObjects(): Observable<any> {
    return this.http.get<any>(environment.api().refObjectsApi).pipe(map((data: any) => data.refObjects));
  }

  updateRefObject(refObject): Observable<RefObject> {
    return this.http
      .put<any>(`${environment.api().refObjectsApi}/${refObject.id}`, refObject)
      .pipe(map((data: any) => data.refObject));
  }

  deleteRefObject(refObjectId: number) {
    return this.http.delete(`${environment.api().refObjectsApi}/${refObjectId}`);
  }

  updateRefObjects(refObjects): Observable<RefObject[]> {
    return this.http
      .put<any>(environment.api().refObjectsApi, refObjects)
      .pipe(map((data: { refObjects: RefObject[] }) => data.refObjects));
  }

  saveBatchRefObjects(refObjects): Observable<any> {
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

  getAllUserSettings(): Observable<UserSettings> {
    return this.http
      .get<{ userSettings: UserSettings }>(environment.api().widgetsApi)
      .pipe(map((data: { userSettings: UserSettings }) => data.userSettings));
  }

  setAllUserSettings(userSettings: UserSettings) {
    return this.http
      .post<{ userSettings: UserSettings }>(environment.api().widgetsApi, userSettings)
      .pipe(map((data: { userSettings: UserSettings }) => data.userSettings));
  }

  getNodeTypes() {
    return this.http.get(`${environment.api().refObjectsApi}/nodeTypes`);
  }

  getAllJournalEntries() {
    return this.http
      .get<any>(environment.api().journalEntriesApi)
      .pipe(map((data: any) => data.journalEntries));
  }

  getAllJournalEntriesByInfoUnitId(infoUnitId) {
    const httpParams = new HttpParams().set('informationUnitId', infoUnitId);
    const httpOptions = { params: httpParams };
    return this.http
      .get<{ journalEntries: JournalEntry[] }>(environment.api().journalEntriesApi, httpOptions)
      .pipe(map((data: any) => data.journalEntries));
  }

  getJournalEntriesByRefObjectId(refObjectId: number) {
    const params = new HttpParams().set('refObjectId', `${refObjectId}`);
    return this.http
      .get<{ journalEntries: JournalEntry[] }>(environment.api().journalEntriesApi, { params })
      .pipe(map((data: { journalEntries: JournalEntry[] }) => data.journalEntries));
  }

  updateJournalEntry(journalEntry): Observable<JournalEntry> {
    return this.http
      .put<{ journalEntry: JournalEntry }>(
        `${environment.api().journalEntriesApi}/${journalEntry.id}`,
        journalEntry,
      )
      .pipe(map((data: { journalEntry: JournalEntry }) => data.journalEntry));
  }

  deleteJournalEntry(entryId) {
    return this.http.delete<JournalEntry>(`${environment.api().journalEntriesApi}/${entryId}`);
  }

  deleteJournalEntries(entryIds) {
    const ids = entryIds.map((entryId) => this.deleteJournalEntry(entryId));
    return zip(...ids);
  }

  updateJournalEntries(journalEntries: Partial<JournalEntry>[]) {
    const entries = journalEntries.map((journalEntry) => this.updateJournalEntry(journalEntry));
    return zip(...entries);
  }

  createJournalEntryByInfoUnitId(infoUnitId, entry) {
    const httpParams = new HttpParams().set('informationUnitId', infoUnitId);
    const httpOptions = { params: httpParams };
    return this.http
      .post<{ journalEntry: JournalEntry }>(environment.api().journalEntriesApi, entry, httpOptions)
      .pipe(map(({ journalEntry }) => journalEntry));
  }

  createJournalEntryByRefObjectId(refObjectId: number, entry: JournalEntry) {
    const params = new HttpParams().set('refObjectId', `${refObjectId}`);
    return this.http
      .post<{ journalEntry: JournalEntry }>(environment.api().journalEntriesApi, entry, {
        params,
      })
      .pipe(map(({ journalEntry }) => journalEntry));
  }

  createJournalEntriesByRefObjectId(refObjectId: number, journalEntries: JournalEntry[]) {
    const entries = journalEntries.map((entry) => this.createJournalEntryByRefObjectId(refObjectId, entry));
    return zip(...entries);
  }

  createJournalEntries(infoUnitId, journalEntries: JournalEntry[]) {
    const entries = journalEntries.map((entry) => this.createJournalEntryByInfoUnitId(infoUnitId, entry));
    return zip(...entries);
  }

  getAccountAmounts(refObjectId: number, startDate?: string, endDate?: string) {
    let params = new HttpParams();
    if (startDate) {
      params = params.set('startDate', startDate);
    }
    if (endDate) {
      params = params.set('endDate', endDate);
    }
    params = params.set('provideMonthAmounts', 'true');
    return this.http
      .get(`${environment.api().refObjectsApi}/${refObjectId}/accounts/amounts`, { params })
      .pipe(map((data: { amountCalculations: AccountTotalsDescriptor[] }) => data.amountCalculations));
  }

  getAccountCategoriesAmounts(refObjectId: number, startDate?: string, endDate?: string) {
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

  getGuvAmounts(refObjectId: number, startDate?: string, endDate?: string) {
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

  getAccountsByRefObjectId(refObjectId: number) {
    return this.http
      .get(`${environment.api().refObjectsApi}/${refObjectId}/accounts`)
      .pipe(map((data: { accounts: Account[] }) => data));
  }

  getCommonBookingAccounts() {
    return this.http
      .get(`${environment.api().accountsApi}`)
      .pipe(map((data: { accounts: Account[] }) => data));
  }

  getPaymentAccounts() {
    return this.http
      .get<PaymentAccount[]>(environment.api().bankAccountsApi)
      .pipe(map((data: any) => data.bankAccounts));
  }

  updatePaymentAccount(id, aliasName, refObjectId) {
    return this.http
      .put<Partial<PaymentAccount>>(`${environment.api().bankAccountsApi}/${id}`, { aliasName, refObjectId })
      .pipe(map((data: any) => data.bankAccount));
  }

  updateBatchPaymentAccounts(payments) {
    const payments$ = payments.map((payment) => {
      const { id, aliasName, refObjectId } = payment;
      return this.updatePaymentAccount(id, aliasName, refObjectId);
    });
    return zip(...payments$);
  }

  getPaymentAccountsOfRefObject(refObjectId) {
    const params = new HttpParams().append('refObjectId', refObjectId);
    return this.http
      .get<any>(environment.api().bankAccountsApi, { params })
      .pipe(map((data: { bankAccounts: PaymentAccount[] }) => data.bankAccounts));
  }

  getTransactions(bankAccountIds, page?, size?) {
    let httpParams = new HttpParams();
    if (page) {
      httpParams = httpParams.append('page', page.toString());
    }
    if (size) {
      httpParams = httpParams.append('size', size.toString());
    }
    if (bankAccountIds) {
      httpParams = httpParams.append('bankAccountIds', bankAccountIds.toString());
    }
    const httpOptions = { params: httpParams };
    return this.http.get<any>(`${environment.api().bankAccountsApi}/transactions`, httpOptions);
  }

  importBank(bankId: number) {
    return this.http.post<any>(`${environment.api().banksApi}/import`, {
      bankId,
    });
  }

  getBankData(id) {
    return this.http.get<any>(`${environment.api().banksApi}/callback/${id}`);
  }

  refreshBankConnections(id) {
    return this.http.get<any>(`${environment.api().banksApi}/connection/update/${id}`);
  }

  searchBanks(searchText: string) {
    const params = new HttpParams().append('searchText', searchText);
    return this.http
      .get<{ results: Bank[] }>(`${environment.api().banksApi}/search`, {
        params,
      })
      .pipe(map((data) => data.results));
  }

  createMatching(matchObj) {
    return this.http.post<any>(environment.api().matchingApi, matchObj);
  }

  getCashBooks(): Observable<CashBook[]> {
    return this.http.get<CashBook[]>(environment.api().cashBooksApi).pipe(map((data: any) => data.cashBooks));
  }

  upsertCashBook(cashBook): Observable<CashBook> {
    return cashBook.id ? this.updateCashBook(cashBook) : this.createCashBook(cashBook);
  }

  createCashBook(cashBook): Observable<CashBook> {
    return this.http
      .post<CashBook>(environment.api().cashBooksApi, cashBook)
      .pipe(map((data: any) => data.cashBook));
  }

  updateCashBook(cashBook) {
    return this.http
      .put<CashBook>(`${environment.api().cashBooksApi}/${cashBook.id}`, cashBook)
      .pipe(map((data: any) => data.cashBook));
  }

  createCashBookTransaction(transaction, cashBookId) {
    return this.http
      .post<CashBookTransaction>(`${environment.api().cashBooksApi}/${cashBookId}/transactions`, transaction)
      .pipe(map((data: any) => data.transaction));
  }

  getCashBookTransactions(cashBookId) {
    return this.http
      .get<any>(`${environment.api().cashBooksApi}/${cashBookId}/transactions`)
      .pipe(map((data: any) => data.transactions));
  }

  getAllCostCenters(refObjectId): Observable<CostCentersData> {
    return this.http.get<CostCentersData>(`${environment.api().refObjectsApi}/${refObjectId}/costCenters`);
  }

  upsertCostCenter(refObjectId, costCenter): Observable<CostCenter> {
    return costCenter.id
      ? this.updateCostCenter(refObjectId, costCenter)
      : this.createCostCenter(refObjectId, costCenter);
  }

  createCostCenter(refObjectId, costCenter): Observable<CostCenter> {
    return this.http
      .post<CostCenter>(`${environment.api().refObjectsApi}/${refObjectId}/costCenters`, costCenter)
      .pipe(map((data: any) => data.costCenter));
  }

  updateCostCenter(refObjectId, costCenter): Observable<CostCenter> {
    return this.http
      .put<CashBook>(
        `${environment.api().refObjectsApi}/${refObjectId}/costCenters/${costCenter.id}`,
        costCenter,
      )
      .pipe(map((data: any) => data.costCenter));
  }

  deleteCostCenter(refObjectId, costCenterId) {
    return this.http.delete(`${environment.api().refObjectsApi}/${refObjectId}/costCenters/${costCenterId}`);
  }

  createPayment(finApiBankAccountId, positions): Observable<any> {
    return this.http
      .post<any>(environment.api().paymentsApi, {
        finApiBankAccountId,
        positions,
      })
      .pipe(map((data: any) => data.payment));
  }

  getPayments(finApiBankAccountId?: number): Observable<Payment[]> {
    let params = new HttpParams();
    if (finApiBankAccountId) {
      params = params.set('finApiBankAccountId', `${finApiBankAccountId}`);
    }
    return this.http
      .get(environment.api().paymentsApi, { params })
      .pipe(map((data: any) => data.finApiPaymentList));
  }

  getImportMappingsByRefObjectId(refObjectId: number) {
    let params = new HttpParams();
    if (refObjectId) {
      params = params.set('refObjectId', `${refObjectId}`);
    }
    return this.http
      .get(environment.api().importMappingsApi, { params })
      .pipe(map((data: { importMappings: ImportMapping[] }) => data.importMappings));
  }

  createImportMapping(importMapping: Partial<ImportMapping>) {
    return this.http
      .post(environment.api().importMappingsApi, importMapping)
      .pipe(map((data: { importMapping: ImportMapping }) => data.importMapping));
  }

  deleteImportMapping(importMappingId: number, refObjectId: number) {
    let params = new HttpParams();
    if (refObjectId) {
      params = params.set('refObjectId', `${refObjectId}`);
    }
    return this.http.delete(`${environment.api().importMappingsApi}/${importMappingId}`, { params });
  }

  getImportContainers(refObjectId: number) {
    let params = new HttpParams();
    if (refObjectId) {
      params = params.set('refObjectId', `${refObjectId}`);
    }
    return this.http
      .get(environment.api().journalEntryImportContainersApi, { params })
      .pipe(map((data: { importContainers: ImportContainer[] }) => data.importContainers));
  }

  createImportContainer(refObjectId: number, importMappingId: number, s3FileId: number) {
    return this.http
      .post(environment.api().journalEntryImportContainersApi, { refObjectId, importMappingId, s3FileId })
      .pipe(map((data: { importContainer: ImportContainer }) => data.importContainer));
  }

  deleteImportContainer(importContainerId: number, refObjectId: number) {
    let params = new HttpParams();
    if (refObjectId) {
      params = params.set('refObjectId', `${refObjectId}`);
    }
    return this.http.delete(`${environment.api().journalEntryImportContainersApi}/${importContainerId}`, {
      params,
    });
  }

  prepareImportContainers(file) {
    const fd = new FormData();
    if (file) {
      fd.append('file', file);
    }
    return this.http
      .post(`${environment.api().journalEntryImportContainersApi}/prepare`, fd)
      .pipe(map((data: { importData: ImportData }) => data.importData));
  }
}
