/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Store } from '@ngrx/store';
import { GeneralApiService, InformationUnitsApiService } from '@app/shared/services/api';
import { share } from 'rxjs/operators';
import { InfoUnitsActions } from '@app/store/entities/infoUnits';
import { Observable, zip } from 'rxjs';
import {
  Categories,
  JournalEntryStatus,
  InfoUnitStatusNumber,
  InformationUnit,
  PartnerType,
  InfoUnitStatusString,
  Partner,
  JournalEntry,
  State,
} from '@app/shared/models';
import { PartnerService } from '@app/shared/services/local/partner.service';
import { PaymentInstanceFacadeService } from '@app/shared/services/facade/payment-instance-facade.service';
import { JournalEntryService } from './journal-entry.service';
import { UtilsService } from './utils.service';

@Injectable({
  providedIn: 'root',
})
export class InfoUnitService {
  constructor(
    private store: Store<State>,
    private apiService: GeneralApiService,
    private informationUnitsApiService: InformationUnitsApiService,
    private journalEntryService: JournalEntryService,
    private partnerService: PartnerService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private utilsService: UtilsService,
    private translate: TranslateService,
  ) {}

  save(infoUnit: InformationUnit, notify = false, hideUPVUpdate = false): Observable<InformationUnit> {
    const api$ = this.informationUnitsApiService.updateInfoUnit(infoUnit).pipe(share());
    api$.subscribe({
      next: (response) =>
        this.store.dispatch(
          InfoUnitsActions.InfoUnitUpdateSuccess({
            infoUnit: response,
            hideUPVUpdate,
            successMessage: notify
              ? this.translate.instant('views.notifications.infoUnitSaveSuccess')
              : undefined,
          }),
        ),
      error: (error) => this.store.dispatch(InfoUnitsActions.InfoUnitUpdateFail({ error })),
    });
    return api$;
  }

  async saveInfoUnit(infoUnit, partner, isPartnerNameExist: boolean) {
    this.store.dispatch(InfoUnitsActions.InfoUnitUpdate());
    if (partner.value?.company && !partner.value?.id && !isPartnerNameExist) {
      const type = this.isDebtor(infoUnit.category) ? PartnerType.debtor : PartnerType.creditor;
      await this.partnerService.createPartnerOnInfoUnitSaving(partner.value, type);
    }
    if (partner.value?.id && partner.isFormChanged) {
      await this.partnerService.updatePartnerOnInfoUnitSaving(partner.value);
    }
  }

  handleJournalEntries(
    infoUnit: InformationUnit,
    journalEntries,
    partner: Partner,
    status: InfoUnitStatusString,
    isBookingsReview?: boolean,
    journalEntriesToDelete?,
    dontFetchPaymentInstances = false,
  ) {
    if (this.canHandleJournalEntries(status, journalEntries, infoUnit)) {
      const filteredJournalEntries = journalEntries.value
        .filter((item) => item.debitPositions[0]?.amount)
        .filter((item) => item.debitPositions[0]?.bookingAccountId)
        .filter((item) => item?.status !== JournalEntryStatus.EXPORTED)
        .map((item) => {
          const { refObjectId, category } = infoUnit;
          return {
            ...item,
            refObjectId,
            category: this.getCategory(category, item, partner),
          };
        });

      let filteredRemovedJournalEntries;
      if (journalEntriesToDelete) {
        filteredRemovedJournalEntries = journalEntriesToDelete
          .filter((item) => item.debitPositions[0])
          .filter((item) => item.debitPositions[0].bookingAccountId)
          .filter((item) => item.debitPositions[0].amount)
          .filter((item) => item.status !== JournalEntryStatus.EXPORTED)
          .map((item) => {
            const { refObjectId, category } = infoUnit;
            return {
              ...item,
              refObjectId,
              category: this.getCategory(category, item, partner),
            };
          });
      }

      if (filteredJournalEntries.length) {
        const scheduledJournalEntries = filteredJournalEntries.filter(
          (entry) => entry?.isRecurring || entry?.isBookingReviewRecurring,
        );
        const regularJournalEntries = filteredJournalEntries.filter(
          (entry) => !entry?.isRecurring && !entry?.isBookingReviewRecurring,
        );
        this.actionForScheduledJournalEntries(
          scheduledJournalEntries,
          infoUnit,
          filteredRemovedJournalEntries,
        );
        this.actionForRegularJournalEntries(
          regularJournalEntries,
          infoUnit,
          filteredRemovedJournalEntries,
          isBookingsReview,
          dontFetchPaymentInstances,
        );
      }
    }
  }

  actionForScheduledJournalEntries(scheduledJournalEntries, infoUnit, filteredRemovedJournalEntries) {
    if (scheduledJournalEntries.length) {
      const scheduledJournalEntriesData = scheduledJournalEntries.map((val) => {
        const { executionDate, scheduledServiceDateEnd, scheduledServiceDateStart, ...rest } = val;
        return {
          informationUnitId: infoUnit?.id,
          journalEntry: {
            ...rest,
          },
          serviceDateEnd: this.utilsService.dateToISOString(scheduledServiceDateEnd, false),
          serviceDateStart: this.utilsService.dateToISOString(scheduledServiceDateStart, false),
          executionDate: this.utilsService.dateToISOString(executionDate, true),
          period: val?.period,
          recurrences: val?.recurrences,
        };
      });
      const scheduledJournalEntriesToCreate = scheduledJournalEntriesData
        .filter((entry) => !entry.journalEntry.id && !entry?.journalEntry?.isBookingReviewRecurring)
        .map((item) => item.journalEntry);

      const scheduledJournalEntriesToCreateFromBookingReview = scheduledJournalEntriesData
        .filter((entry) => !entry.journalEntry.id && entry?.journalEntry?.isBookingReviewRecurring)
        .map((item) => item.journalEntry);

      const scheduledJournalEntriesToUpdate = scheduledJournalEntriesData
        .filter((entry) => !!entry.journalEntry.id)
        .map((item) => {
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { paymentInstance, ...journalEntry } = item.journalEntry;
          return journalEntry;
        });

      const filteredRemovedJournalEntriesWithoutPaymentInstances = filteredRemovedJournalEntries?.map(
        (entry) => {
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { paymentInstance, ...journalEntry } = entry;
          return journalEntry;
        },
      );

      if (scheduledJournalEntriesToCreate.length) {
        const createScheduledJournalEntries = { createScheduledDTOList: scheduledJournalEntriesData };
        this.paymentInstanceFacadeService.createScheduledPaymentInstance(
          infoUnit.id,
          createScheduledJournalEntries,
        );
      }
      if (
        scheduledJournalEntriesToUpdate.length ||
        scheduledJournalEntriesToCreateFromBookingReview?.length
      ) {
        this.paymentInstanceFacadeService.updateScheduledPymentInstance(
          scheduledJournalEntriesToUpdate,
          filteredRemovedJournalEntriesWithoutPaymentInstances,
          scheduledJournalEntriesToCreateFromBookingReview,
        );
      }
    }
  }

  private actionForRegularJournalEntries(
    regularJournalEntries,
    infoUnit: InformationUnit,
    filteredRemovedJournalEntries,
    isBookingsReview,
    dontFetchPaymentInstances,
  ) {
    if (regularJournalEntries.length) {
      const journalEntriesToCreate = regularJournalEntries.filter((entry) => !entry.id);
      const journalEntriesToUpdate = regularJournalEntries.filter((entry) => !!entry.id);
      const regularPaymentInstanceId = regularJournalEntries[0]?.paymentInstanceId;
      const journalEntriesData = { journalEntriesToCreate, journalEntriesToUpdate };
      if (regularPaymentInstanceId) {
        this.paymentInstanceFacadeService.updatePymentInstance(
          regularPaymentInstanceId,
          {
            journalEntriesToCreate,
            journalEntriesToUpdate,
            journalEntriesToDelete: filteredRemovedJournalEntries,
          },
          isBookingsReview,
          dontFetchPaymentInstances,
        );
      } else {
        this.paymentInstanceFacadeService.createRegularPaymentInstance(infoUnit.id, journalEntriesData);
      }
    }
  }

  deleteJournalEntries(journalEntryIds: number[]): Promise<boolean> {
    return this.journalEntryService.deleteJournalEntries(journalEntryIds);
  }

  deleteInfoUnit(id: number, isLast: boolean): Observable<InformationUnit> {
    const api$ = this.informationUnitsApiService.deleteInfoUnit(id).pipe(share());
    api$.subscribe(() => this.store.dispatch(InfoUnitsActions.InfoUnitDelete({ id, isLast })));
    return api$;
  }

  deleteInfoUnits(infoUnits: InformationUnit[], isLast: boolean): Observable<InformationUnit[]> {
    const ids = infoUnits.map(({ id }) => this.deleteInfoUnit(id, isLast));
    return zip(...ids);
  }

  saveInfoUnits(infoUnitIds: number[], fields: string[]): Observable<InformationUnit[]> {
    const ids = infoUnitIds.map((id) => this.save({ id, ...fields }));
    return zip(...ids);
  }

  isDebtor(category: string): boolean {
    return (category && category === Categories.OUTGOING_INVOICE) || category === Categories.REVENUE_CONTRACT;
  }

  isCategoryContract(category: string): boolean {
    return category === Categories.COST_CONTRACT || category === Categories.REVENUE_CONTRACT;
  }

  isCategoryApplicableForReverseCharge(category: string): boolean {
    return category === Categories.COST_CONTRACT || category === Categories.INCOMING_INVOICE;
  }

  isCategoryDirectionReversed(category: string): boolean {
    return category === Categories.REVENUE_CONTRACT || category === Categories.OUTGOING_INVOICE;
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

  getFilePreviewUrl(id: number): Observable<{
    fileId: string;
    fileURL: string;
  }> {
    return this.apiService.getFilePreviewUrl(id);
  }

  canHandleJournalEntries(status: InfoUnitStatusString, journalEntries, infoUnit: InformationUnit) {
    return (
      InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.ASCERTAINED ||
      (journalEntries &&
        ((journalEntries.isFormChanged && infoUnit.refObjectId === journalEntries.value[0].refObjectId) ||
          infoUnit.refObjectId !== journalEntries?.value[0]?.refObjectId))
    );
  }

  getCategory(category: string, item: JournalEntry, partner: Partner) {
    return {
      ...(this.isCategoryDirectionReversed(category) ? item?.debitPositions[0] : item?.creditPositions[0]),
      bookingAccountId: partner?.bookingAccountId ?? null,
    };
  }
}
