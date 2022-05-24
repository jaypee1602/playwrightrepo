/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { ApiService } from '@app/core/services/api.service';
import { share } from 'rxjs/operators';
import { InfoUnitsActions } from '@app/core/entities/infoUnits';
import { Observable, zip } from 'rxjs';
import {
  Categories,
  JournalEntryStatus,
  InfoUnitStatusNumber,
  InformationUnit,
  PartnerType,
  InfoUnitStatusString,
  JournalEntrySourceType,
} from '@app/core/models';
import { PartnerService } from '@app/core/services/partner.service';
import { EntityActions } from '@app/core/entities';
import { JournalEntryService } from './journal-entry.service';
import { PaymentInstanceFacadeService } from './paymentInstance/payment-instance-facade.service';
import { PaymentInstanceService } from './paymentInstance/payment-instance.service';
import { UtilsService } from './utils.service';

@Injectable({
  providedIn: 'root',
})
export class InfoUnitService {
  constructor(
    private store: Store<State>,
    private apiService: ApiService,
    private journalEntryService: JournalEntryService,
    private partnerService: PartnerService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private paymentInstanceService: PaymentInstanceService,
    private utilsService: UtilsService,
  ) {
    this.loadInfoUnits();
  }

  save(infoUnit: InformationUnit, notify = false): Observable<InformationUnit> {
    const api$ = this.apiService.updateInfoUnit(infoUnit).pipe(share());
    api$.subscribe(
      (response) =>
        this.store.dispatch(
          InfoUnitsActions.InfoUnitUpdateSuccess({
            infoUnit: response,
            successMessage: notify ? 'views.notifications.infoUnitSaveSuccess' : undefined,
          }),
        ),
      (error) => this.store.dispatch(InfoUnitsActions.InfoUnitUpdateFail({ error })),
    );
    return api$;
  }

  async saveInfoUnit(
    infoUnit,
    journalEntries,
    partner,
    isPartnerNameExist: boolean,
    status: InfoUnitStatusString,
    settings: { notify?: boolean } = { notify: false },
  ) {
    this.store.dispatch(InfoUnitsActions.InfoUnitUpdate());
    const target = { ...infoUnit, paymentAccount: undefined };
    let newPartner;
    if (partner.value?.company && !partner.value?.id && !isPartnerNameExist) {
      const type = this.isDebtor(infoUnit.category) ? PartnerType.debtor : PartnerType.creditor;
      newPartner = await this.partnerService.createPartnerOnInfoUnitSaving(partner.value, type);
    }
    if (partner.value?.id && partner.isFormChanged) {
      newPartner = await this.partnerService.updatePartnerOnInfoUnitSaving(partner.value);
    }
    // return this.handleJournalEntries(
    //   target,
    //   journalEntries,
    //   newPartner || partner.value,
    //   status,
    //   settings.notify,
    // );
  }

  async handleJournalEntries(
    infoUnit: InformationUnit,
    journalEntries,
    partner,
    status: InfoUnitStatusString,
    notify = false,
  ) {
    // const partnerId = partner && partner.id;
    if (
      InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.ASCERTAINED &&
      journalEntries &&
      ((journalEntries.isFormChanged && infoUnit.refObjectId === journalEntries.value[0].refObjectId) ||
        infoUnit.refObjectId !== (journalEntries.value[0] && journalEntries.value[0].refObjectId))
    ) {
      // filter invalid positions and exported journal entries
      const filteredJournalEntries = journalEntries.value
        .filter((item) => item.debitPositions[0])
        .filter((item) => item.debitPositions[0].bookingAccountId)
        .filter((item) => item.debitPositions[0].amount)
        .filter((item) => item.status !== JournalEntryStatus.EXPORTED)
        .map((item) => {
          const { refObjectId, category } = infoUnit;
          const newItem = { ...item, refObjectId };
          const target = this.isCategoryDirectionReversed(category)
            ? newItem.debitPositions[0]
            : newItem.creditPositions[0];
          target.bookingAccountId = partner?.bookingAccountId ?? null;
          return newItem;
        });

      if (filteredJournalEntries.length) {
        const scheduledJournalEntries = filteredJournalEntries.filter((entry) => entry.isRecurring);
        const regularJournalEntries = filteredJournalEntries.filter((entry) => !entry.isRecurring);
        if (scheduledJournalEntries.length) {
          const scheduledJournalEntriesData = scheduledJournalEntries.map((val) => ({
            informationUnitId: infoUnit.id,
            journalEntry: {
              ...val,
            },
            serviceDateEnd: this.utilsService.dateToISOString(val.scheduledServiceDateEnd, false),
            serviceDateStart: this.utilsService.dateToISOString(val.scheduledServiceDateStart, false),
            executionDate: this.utilsService.dateToISOString(val.scheduledServiceDateStart, true),
            period: val.period,
            recurrences: val.recurrences,
          }));
          const createScheduledJournalEntries = { createScheduledDTOList: scheduledJournalEntriesData };
          this.paymentInstanceFacadeService.createScheduledPaymentInstance(createScheduledJournalEntries);
        }

        if (regularJournalEntries.length) {
          const journalEntriesToCreate = regularJournalEntries.filter((entry) => !entry.id);
          const journalEntriesToUpdate = regularJournalEntries.filter((entry) => !!entry.id);
          const regularPaymentInstanceId = infoUnit.accounting?.regularPaymentInstanceId;
          const journalEntriesData = { journalEntriesToCreate, journalEntriesToUpdate };

          if (regularPaymentInstanceId) {
            this.paymentInstanceFacadeService.updatePymentInstance(regularPaymentInstanceId, {
              journalEntriesToCreate,
              journalEntriesToUpdate,
            });
          } else {
            this.paymentInstanceFacadeService.createRegularPaymentInstance(infoUnit.id, journalEntriesData);
          }
        }

        // if (newJournalEntries.length) {
        //   await this.journalEntryService.createJournalEntriesByInfoUnitId(newJournalEntries, infoUnit.id);
        // }

        // if (existingJournalEntries.length) {
        //   await this.journalEntryService.updateJournalEntries(existingJournalEntries);
        // }
      }
    }

    // return this.save({ ...infoUnit, partnerId, status }, notify);
  }

  updatePaymentInstance() {}

  deleteJournalEntries(journalEntryIds: number[]): Promise<boolean> {
    return this.journalEntryService.deleteJournalEntries(journalEntryIds);
  }

  deleteInfoUnit(id: number): Observable<InformationUnit> {
    const api$ = this.apiService.deleteInfoUnit(id).pipe(share());
    api$.subscribe(() => this.store.dispatch(InfoUnitsActions.InfoUnitDelete({ id })));
    return api$;
  }

  deleteInfoUnits(infoUnits: InformationUnit[]): Observable<InformationUnit[]> {
    const ids = infoUnits.map(({ id }) => this.deleteInfoUnit(id));
    return zip(...ids);
  }

  saveInfoUnits(infoUnitIds: number[], fields: string[]): Observable<InformationUnit[]> {
    const ids = infoUnitIds.map((id) => this.save({ id, ...fields }));
    return zip(...ids);
  }

  isDebtor(category: string): boolean {
    return (category && category === Categories.OUTGOING_INVOICE) || category === Categories.DEBIT_CONTRACT;
  }

  isCategoryContract(category: string): boolean {
    return category === Categories.CREDIT_CONTRACT || category === Categories.DEBIT_CONTRACT;
  }

  isCategoryApplicableForReverseCharge(category: string): boolean {
    return category === Categories.CREDIT_CONTRACT || category === Categories.INCOMING_INVOICE;
  }

  isCategoryDirectionReversed(category: string): boolean {
    return category === Categories.DEBIT_CONTRACT || category === Categories.OUTGOING_INVOICE;
  }

  isCategoryImportantDocument(category: string): boolean {
    return category === Categories.IMPORTANT_DOCUMENT;
  }

  isCategoryTypeChanged(cat1: string, cat2: string): boolean {
    return (this.isDebtor(cat1) && !this.isDebtor(cat2)) || (this.isDebtor(cat2) && !this.isDebtor(cat1));
  }

  getFileDataStreamUrl(id: number): string {
    return this.apiService.getFileDataStreamUrl(id);
  }

  loadInfoUnits(): void {
    this.store.dispatch(EntityActions.InfoUnitsActions.loadInfoUnits());
  }

  getInfoInitById(infoUnitId: number): void {
    this.store.dispatch(EntityActions.InfoUnitsActions.loadInfoUnitById({ infoUnitId }));
  }
}
