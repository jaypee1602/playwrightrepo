/* eslint-disable @typescript-eslint/no-unused-expressions */
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams, HttpResponse } from '@angular/common/http';
import { combineLatest, Observable, of, zip } from 'rxjs';
import { map } from 'rxjs/operators';

import {
  RefObject,
  Category,
  InformationUnit,
  Partner,
  User,
  JournalEntry,
  Account,
  CashBook,
  CashBookTransaction,
  InformationUnitComment,
  UserRights,
  CostCenter,
  UserSettings,
  CostCentersData,
  Payment,
  TotalsDescriptor,
  AccountAmountsCalculation,
  JournalEntryExportContainer,
  BankAccount,
  ImportMapping,
  ImportData,
  ImportContainer,
  Transaction,
  Paging,
  AccountTotalsDescriptor,
  Matching,
  TransactionAssignCreate,
  TransactionAssign,
  UserCreate,
  PaymentPositions,
} from '@app/core/models';
import { StoreService } from '@app/core/services/store.service';
import { environment } from '../../../environments/environment';

type DeleteResponse = { message: string; errors: string[] };

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(private http: HttpClient, private storeService: StoreService) {}

  getCategories(): Observable<Category[]> {
    return this.http
      .get(`${environment.api().informationUnitsApi}/categories`)
      .pipe(map((data: { categories: Category[] }) => data.categories));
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
      .get(environment.api().informationUnitsApi, { params })
      .pipe(map((data: { informationUnits: InformationUnit[] }) => data.informationUnits));
  }

  getInformationUnitById(id: string | number): Observable<InformationUnit> {
    return this.http
      .get(`${environment.api().informationUnitsApi}/${id}`)
      .pipe(map((data: { informationUnit: InformationUnit }) => data.informationUnit));
  }

  getFileDataStreamUrl(id: string | number): string {
    return `${environment.api().filesApi}/${id}/download?auth_token=${this.storeService.retrieve()}`;
  }

  getPartners(): Observable<Partner[]> {
    return this.http
      .get(environment.api().partnersApi)
      .pipe(map((data: { partners: Partner[] }) => data.partners));
  }

  upsertPartner(partner: Partial<Partner>): Observable<Partner> {
    return partner.id ? this.updatePartner(partner) : this.createPartner(partner);
  }

  createPartner(partner: Partial<Partner>): Observable<Partner> {
    return this.http
      .post(environment.api().partnersApi, partner)
      .pipe(map((data: { partner: Partner }) => data.partner));
  }

  updatePartner(partner: Partial<Partner>): Observable<Partner> {
    return this.http
      .put(`${environment.api().partnersApi}/${partner.id}`, partner)
      .pipe(map((data: { partner: Partner }) => data.partner));
  }

  deletePartner(partnerId: number): Observable<Partial<Partner>> {
    return this.http.delete(`${environment.api().partnersApi}/${partnerId}`);
  }

  deleteInfoUnit(infoUnitId: number): Observable<InformationUnit> {
    return this.http.delete(`${environment.api().informationUnitsApi}/${infoUnitId}`);
  }

  updateInfoUnit(infoUnit: Partial<InformationUnit>): Observable<InformationUnit> {
    const { id, ...fields } = infoUnit;

    return this.http
      .put(`${environment.api().informationUnitsApi}/${id}`, fields)
      .pipe(map((data: { informationUnit: InformationUnit }) => data.informationUnit));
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

  getInfoUnitById(infoUnitId: number): Observable<InformationUnit> {
    return this.http
      .get(`${environment.api().informationUnitsApi}/${infoUnitId}`)
      .pipe(map((data: { informationUnit: InformationUnit }) => data.informationUnit));
  }

  getAllUsers(): Observable<User[]> {
    return this.http.get(environment.api().usersApi).pipe(map((data: { users: User[] }) => data.users));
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

  getJournalEntryExportCsvString(
    refObjectId: number,
    exportContainerId: number,
  ): Observable<{ body: string; filename: string }> {
    const apiUrl = `${
      environment.api().refObjectsApi
    }/${refObjectId}/journalEntryExportContainers/download/${exportContainerId}`;
    return this.getCsvString(apiUrl, refObjectId);
  }

  getJournalEntryExportContainers(refObjectId: number): Observable<JournalEntryExportContainer[]> {
    return this.http
      .get<{ exportContainers: JournalEntryExportContainer[] }>(
        `${environment.api().refObjectsApi}/${refObjectId}/journalEntryExportContainers`,
      )
      .pipe(map((data: { exportContainers: JournalEntryExportContainer[] }) => data.exportContainers));
  }

  createJournalEntryExportContainer(
    refObjectId: number,
    yearMonth: string,
  ): Observable<JournalEntryExportContainer> {
    const params = new HttpParams().set('yearMonth', yearMonth);

    return this.http
      .post<{ exportContainer: JournalEntryExportContainer }>(
        `${environment.api().refObjectsApi}/${refObjectId}/journalEntryExportContainers`,
        null,
        { params },
      )
      .pipe(map((data: { exportContainer: JournalEntryExportContainer }) => data.exportContainer));
  }

  updateBatchUsersRights(usersRights: UserRights[]): Observable<UserRights[]> {
    return this.http
      .put<{ usersRights: UserRights[] }>(environment.api().userRightsApi, usersRights)
      .pipe(map((response: { usersRights: UserRights[] }) => response.usersRights));
  }

  getUserRights(userId: number): Observable<Partial<UserRights>> {
    return this.http.get(`${environment.api().userRightsApi}/${userId}`);
  }

  updateUserRights(userRights: UserRights): Observable<Partial<UserRights>> {
    return this.http.put(`${environment.api().userRightsApi}/${userRights.userId}`, userRights);
  }

  upsertUser(user: Partial<UserCreate>): Observable<User> {
    return user.id ? this.updateUser(user) : this.createUser(user);
  }

  createUser(user: Partial<User>): Observable<User> {
    return this.http.post(environment.api().usersApi, user).pipe(map((data: { user: User }) => data.user));
  }

  updateUser(user: Partial<User>): Observable<User> {
    return this.http
      .put(`${environment.api().usersApi}/${user.id}`, user)
      .pipe(map((data: { user: User }) => data.user));
  }

  deleteUser(userId: number): Observable<Partial<User>> {
    return this.http.delete(`${environment.api().usersApi}/${userId}`);
  }

  getMyUser(): Observable<User> {
    return this.http.get(`${environment.api().usersApi}/me`).pipe(map((data: { user: User }) => data.user));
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

  getAllUserSettings(): Observable<UserSettings> {
    return this.http
      .get<{ userSettings: UserSettings }>(environment.api().widgetsApi)
      .pipe(map((data: { userSettings: UserSettings }) => data.userSettings));
  }

  setAllUserSettings(userSettings: UserSettings): Observable<UserSettings> {
    return this.http
      .post<{ userSettings: UserSettings }>(environment.api().widgetsApi, userSettings)
      .pipe(map((data: { userSettings: UserSettings }) => data.userSettings));
  }

  getAllJournalEntries(): Observable<{ journalEntries: JournalEntry[]; pageable?: Paging }> {
    return this.http.get<{ journalEntries: JournalEntry[]; pageable?: Paging }>(
      environment.api().journalEntriesApi,
    );
  }

  getAllJournalEntriesByInfoUnitId(
    infoUnitId: number,
  ): Observable<{ journalEntries: JournalEntry[]; pageable?: Paging }> {
    const httpParams = new HttpParams().set('informationUnitId', infoUnitId);
    const httpOptions = { params: httpParams };
    return this.http.get<{ journalEntries: JournalEntry[]; pageable?: Paging }>(
      environment.api().journalEntriesApi,
      httpOptions,
    );
  }

  getJournalEntriesByRefObjectId(
    refObjectId: number,
    page?: number,
    size?: number,
  ): Observable<{ journalEntries: JournalEntry[]; pageable?: Paging }> {
    let params = new HttpParams();
    params = params.append('refObjectId', `${refObjectId}`);
    // eslint-disable @typescript-eslint/no-unused-expressions
    page && (params = params.append('page', `${page}`));
    size && (params = params.append('size', `${size}`));
    let JournalEntriesUrl = environment.api().journalEntriesApi;
    (page || size) && (JournalEntriesUrl = `${JournalEntriesUrl}/paginated`);
    return this.http.get<{ journalEntries: JournalEntry[]; pageable?: Paging }>(JournalEntriesUrl, {
      params,
    });
  }

  updateJournalEntry(journalEntry: Partial<JournalEntry>): Observable<JournalEntry> {
    return this.http
      .put<{ journalEntry: JournalEntry }>(
        `${environment.api().journalEntriesApi}/${journalEntry.id}`,
        journalEntry,
      )
      .pipe(map((data: { journalEntry: JournalEntry }) => data.journalEntry));
  }

  getJournalEntryById(id: number): Observable<JournalEntry> {
    return this.http
      .get(`${environment.api().journalEntriesApi}/${id}`)
      .pipe(map((data: { journalEntry: JournalEntry }) => data.journalEntry));
  }

  deleteJournalEntry(entryId: number): Observable<JournalEntry> {
    return this.http.delete<JournalEntry>(`${environment.api().journalEntriesApi}/${entryId}`);
  }

  deleteJournalEntries(entryIds: number[]): Observable<JournalEntry[]> {
    const ids = entryIds.map((entryId) => this.deleteJournalEntry(entryId));
    return zip(...ids);
  }

  updateJournalEntries(journalEntries: Partial<JournalEntry>[]): Observable<JournalEntry[]> {
    const entries = journalEntries.map((journalEntry) => this.updateJournalEntry(journalEntry));
    return zip(...entries);
  }

  createJournalEntryByInfoUnitId(infoUnitId: number, entry: JournalEntry): Observable<JournalEntry> {
    const httpParams = new HttpParams().set('informationUnitId', infoUnitId);
    const httpOptions = { params: httpParams };
    return this.http
      .post<{ journalEntry: JournalEntry }>(environment.api().journalEntriesApi, entry, httpOptions)
      .pipe(map(({ journalEntry }) => journalEntry));
  }

  createJournalEntryByRefObjectId(refObjectId: number, entry: JournalEntry): Observable<JournalEntry> {
    const params = new HttpParams().set('refObjectId', `${refObjectId}`);
    return this.http
      .post<{ journalEntry: JournalEntry }>(environment.api().journalEntriesApi, entry, {
        params,
      })
      .pipe(map(({ journalEntry }) => journalEntry));
  }

  createJournalEntriesByRefObjectId(
    refObjectId: number,
    journalEntries: JournalEntry[],
  ): Observable<JournalEntry[]> {
    const entries = journalEntries.map((entry) => this.createJournalEntryByRefObjectId(refObjectId, entry));
    return zip(...entries);
  }

  createJournalEntries(infoUnitId: number, journalEntries: JournalEntry[]): Observable<JournalEntry[]> {
    const entries = journalEntries.map((entry) => this.createJournalEntryByInfoUnitId(infoUnitId, entry));
    return zip(...entries);
  }

  getAccountAmounts(
    refObjectId: number,
    startDate?: string,
    endDate?: string,
  ): Observable<AccountAmountsCalculation> {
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

  getCommonBookingAccounts(): Observable<{ accounts: Account[] }> {
    return this.http
      .get(`${environment.api().accountsApi}`)
      .pipe(map((data: { accounts: Account[] }) => data));
  }

  // this.http
  //     .get(environment.api().bankAccountsApi)
  //     .pipe(map((data: { bankAccounts: BankAccount[] }) => data.bankAccounts));
  getPaymentAccounts(): Observable<BankAccount[]> {
    return of([
      {
        id: 1,
        uuid: '51a87ad7-779d-4c5c-acea-1b6a4b8a4782',
        created: '2022-05-31T01:30:22Z',
        updated: '2022-05-31T01:30:22Z',
        refObjectId: null,
        bookingAccountId: 1409,
        finApiId: 1944522,
        accountNumber: '111111100',
        subAccountNumber: null,
        name: 'Main-TestAccount',
        aliasName: null,
        iban: 'DE77533700080111111100',
        bic: null,
        currency: 'EUR',
        type: 'Checking',
        balance: 12004.51,
        overdraft: null,
        overdraftLimit: null,
        customOverdraftLimit: null,
        availableFunds: null,
        status: 'IMPORTED',
        isNew: true,
        inUse: false,
      },
      {
        id: 2,
        uuid: 'a766f96e-aa55-4894-9ebf-cabc9ed947d4',
        created: '2022-05-31T01:30:22Z',
        updated: '2022-05-31T01:32:47Z',
        refObjectId: null,
        bookingAccountId: 1410,
        finApiId: 1944523,
        accountNumber: '111111101',
        subAccountNumber: null,
        name: 'Savings-TestAccount',
        aliasName: null,
        iban: 'DE50533700080111111101',
        bic: null,
        currency: 'EUR',
        type: 'Savings',
        balance: 0,
        overdraft: null,
        overdraftLimit: null,
        customOverdraftLimit: null,
        availableFunds: null,
        status: 'IMPORTED',
        isNew: true,
        inUse: false,
      },
      {
        id: 3,
        uuid: '37a032d1-a639-493c-9ea9-6eaea14f867b',
        created: '2022-05-31T01:30:22Z',
        updated: '2022-05-31T01:32:47Z',
        refObjectId: 2,
        bookingAccountId: 1411,
        finApiId: 1944524,
        accountNumber: '111111102',
        subAccountNumber: null,
        name: 'Secondary-TestAccount',
        aliasName: null,
        iban: 'DE23533700080111111102',
        bic: null,
        currency: 'EUR',
        type: 'Checking',
        balance: 12004.51,
        overdraft: null,
        overdraftLimit: null,
        customOverdraftLimit: null,
        availableFunds: null,
        status: 'IMPORTED',
        isNew: true,
        inUse: false,
      },
    ]);
  }

  updatePaymentAccount(
    id: number,
    aliasName: string,
    refObjectId: number,
    customOverdraftLimit: number,
  ): Observable<BankAccount> {
    return this.http
      .put(`${environment.api().bankAccountsApi}/${id}`, { aliasName, refObjectId, customOverdraftLimit })
      .pipe(map((data: { bankAccount: BankAccount }) => data.bankAccount));
  }

  updateBatchPaymentAccounts(payments: BankAccount[]): Observable<BankAccount[]> {
    const payments$ = payments.map((payment) => {
      const { id, aliasName, refObjectId, customOverdraftLimit } = payment;
      return this.updatePaymentAccount(id, aliasName, refObjectId, customOverdraftLimit);
    });
    return zip(...payments$);
  }

  getPaymentAccountsOfRefObject(refObjectId: number): Observable<BankAccount[]> {
    const params = new HttpParams().append('refObjectId', refObjectId);
    return this.http
      .get(environment.api().bankAccountsApi, { params })
      .pipe(map((data: { bankAccounts: BankAccount[] }) => data.bankAccounts));
  }

  getTransactions(
    bankAccountIds: string[] | number[],
    page?: number,
    size?: number,
    sortProperty?: string,
    sortDirection?: string,
    status?: number,
    fromDate?: string,
  ): Observable<{ transactions: Transaction[]; pageable: Paging }> {
    let httpParams = new HttpParams();
    if (page) {
      httpParams = httpParams.append('page', page.toString());
    }
    if (size) {
      httpParams = httpParams.append('size', size.toString());
    }
    if (sortProperty) {
      httpParams = httpParams.append('sort', `${sortProperty},${sortDirection}`);
    }
    if (status) {
      httpParams = httpParams.append('status', status.toString());
    }
    if (fromDate) {
      httpParams = httpParams.append('fromDate', fromDate);
    }
    if (bankAccountIds) {
      httpParams = httpParams.append('bankAccountIds', bankAccountIds.toString());
    }
    const httpOptions = { params: httpParams };
    // this.http.get<{ transactions: Transaction[]; pageable: Paging }>(
    //   `${environment.api().bankAccountsApi}/transactions`,
    //   httpOptions,
    // );
    return of({
      transactions: [
        {
          id: 1,
          uuid: 'eb84dcf6-68a5-4b5a-8663-51dbe9969ee9',
          created: '2022-05-31T01:30:22Z',
          updated: '2022-06-01T03:08:09Z',
          finApiId: 1944524,
          accountId: 3,
          counterpart: {
            id: 23547,
            uuid: '1ac59e14-4e05-4586-ad75-9ebf3018b7e7',
            created: '2022-06-01T03:08:09Z',
            updated: null,
            name: 'TueV Bayern',
            accountNumber: '111111102',
            iban: 'DE13700800000061110500',
            blz: '70080000',
            bic: 'DRESDEFF700',
            bankName: 'Commerzbank vormals Dresdner Bank',
            mandateReference: null,
            customerReference: null,
            creditorId: null,
            debitorId: null,
          },
          category: null,
          labels: [],
          valueDate: '2014-04-24T10:00:00Z',
          bankBookingDate: '2014-04-24T10:00:00Z',
          finApiBookingDate: '2014-04-24T10:00:00Z',
          amount: -89.81,
          purpose: 'RE. 745259',
          type: null,
          typeCodeZka: null,
          typeCodeSwift: null,
          sepaPurposeCode: null,
          primanota: null,
          isPotentialDuplicate: false,
          isAdjustingEntry: false,
          isNew: true,
          importDate: '2022-05-30T02:24:09Z',
          endToEndReference: null,
          compensationAmount: null,
          originalAmount: null,
          differentCreditor: null,
          differentDebtor: null,
          status: 100,
          matching: null,
          transactionAssign: null,
        },
      ],
      pageable: {
        currentPageNumber: 0,
        pageSize: 20,
        nextPageNumber: 1,
        hasPreviousPage: false,
        totalElements: 5886,
      },
    });
  }

  getBankData(id: number | string): Observable<any> {
    return this.http.get(`${environment.api().banksApi}/callback/${id}`);
  }

  refreshBankConnections(id: number): Observable<any> {
    return this.http.get(`${environment.api().banksApi}/connection/update/${id}`);
  }

  createMatching(matchObj: any): Observable<Matching> {
    return this.http
      .post(environment.api().matchingApi, matchObj)
      .pipe(map((data: { matching: any }) => data.matching));
  }

  updateMatching(matchingId: number, matchObj: Matching): Observable<Matching> {
    return this.http
      .put(`${environment.api().matchingApi}/${matchingId}`, matchObj)
      .pipe(map((data: { matching: Matching }) => data.matching));
  }

  getMatching(): Observable<Matching[]> {
    return this.http
      .get(environment.api().matchingApi)
      .pipe(map((data: { matchings: Matching[] }) => data.matchings));
  }

  deleteMatching(id: number): Observable<Matching> {
    return this.http.delete(`${environment.api().matchingApi}/${id}`);
  }

  getCashBooks(): Observable<CashBook[]> {
    return this.http
      .get(environment.api().cashBooksApi)
      .pipe(map((data: { cashBooks: CashBook[] }) => data.cashBooks));
  }

  upsertCashBook(cashBook: CashBook): Observable<CashBook> {
    return cashBook.id ? this.updateCashBook(cashBook) : this.createCashBook(cashBook);
  }

  createCashBook(cashBook: CashBook): Observable<CashBook> {
    return this.http
      .post(environment.api().cashBooksApi, cashBook)
      .pipe(map((data: { cashBook: CashBook }) => data.cashBook));
  }

  updateCashBook(cashBook: CashBook): Observable<CashBook> {
    return this.http
      .put(`${environment.api().cashBooksApi}/${cashBook.id}`, cashBook)
      .pipe(map((data: { cashBook: CashBook }) => data.cashBook));
  }

  createCashBookTransaction(
    transaction: CashBookTransaction,
    cashBookId: number,
  ): Observable<CashBookTransaction> {
    return this.http
      .post(`${environment.api().cashBooksApi}/${cashBookId}/transactions`, transaction)
      .pipe(map((data: { transaction: CashBookTransaction }) => data.transaction));
  }

  getCashBookTransactions(cashBookId: number): Observable<CashBookTransaction[]> {
    return this.http
      .get(`${environment.api().cashBooksApi}/${cashBookId}/transactions`)
      .pipe(map((data: { transactions: CashBookTransaction[] }) => data.transactions));
  }

  getAllCostCenters(refObjectId: number): Observable<CostCentersData> {
    return this.http.get<CostCentersData>(`${environment.api().refObjectsApi}/${refObjectId}/costCenters`);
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

  createPayment(
    callbackUrlBasePath: string,
    finApiBankAccountId: number,
    positions: PaymentPositions[],
  ): Observable<Payment> {
    return this.http
      .post(environment.api().paymentsApi, {
        callbackUrlBasePath,
        finApiBankAccountId,
        positions,
      })
      .pipe(map((data: { payment: Payment }) => data.payment));
  }

  getPayments(finApiBankAccountId?: number): Observable<Payment[]> {
    let params = new HttpParams();
    if (finApiBankAccountId) {
      params = params.set('finApiBankAccountId', `${finApiBankAccountId}`);
    }
    return this.http
      .get(environment.api().paymentsApi, { params })
      .pipe(map((data: { payments: Payment[] }) => data.payments));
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
  ): Observable<ImportContainer> {
    return this.http
      .post(`${environment.api().refObjectsApi}/${refObjectId}/journalEntryImportContainers`, {
        importMappingId,
        s3FileId,
      })
      .pipe(map((data: { importContainer: ImportContainer }) => data.importContainer));
  }

  getJournalEntryImportCsvString(
    refObjectId: number,
    importContainerId: number,
  ): Observable<{ body: string; filename: string }> {
    const apiUrl = `${
      environment.api().refObjectsApi
    }/${refObjectId}/journalEntryImportContainers/download/${importContainerId}`;
    return this.getCsvString(apiUrl, refObjectId);
  }

  getCsvString(apiUrl: string, refObjectId: number): Observable<{ body: string; filename: string }> {
    const params = new HttpParams().set('refObjectId', `${refObjectId}`);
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

          return { filename, body: response.body };
        }),
      );
  }

  deleteImportContainer(importContainerId: number, refObjectId: number): Observable<ImportContainer> {
    return this.http.delete(
      `${environment.api().refObjectsApi}/${refObjectId}/journalEntryImportContainers/${importContainerId}`,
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

  getTransactionById(id: number): Observable<Transaction> {
    return this.http
      .get(`${environment.api().bankAccountsApi}/transactions/${id}`)
      .pipe(map((data: { transaction: Transaction }) => data.transaction));
  }

  getBatchTransactions(transactionsIds: number[]): Observable<Transaction[]> {
    const ids = transactionsIds.map((id) => this.getTransactionById(id));
    return zip(...ids);
  }

  getTransactionAssigns(): Observable<TransactionAssign[]> {
    return this.http
      .get(environment.api().transactionAssignsApi)
      .pipe(map((data: { transactionAssigns: TransactionAssign[] }) => data.transactionAssigns));
  }

  createTransactionAssign(createTransactionAssign: TransactionAssignCreate): Observable<TransactionAssign> {
    return this.http
      .post(environment.api().transactionAssignsApi, createTransactionAssign)
      .pipe(map((data: { transactionAssign: TransactionAssign }) => data.transactionAssign));
  }

  deleteTransactionAssign(id: number): Observable<DeleteResponse> {
    return this.http.delete<DeleteResponse>(`${environment.api().transactionAssignsApi}/${id}`);
  }
}
