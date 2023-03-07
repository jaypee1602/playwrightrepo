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
  Partner,
} from '@app/core/models';
import { PartnerService } from '@app/core/services/partner.service';
import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';
import { InformationUnitsApiService } from '@app/core/services/api/information-units.api.service';
import { JournalEntryService } from './journal-entry.service';
import { UtilsService } from './utils.service';

@Injectable({
  providedIn: 'root',
})
export class InfoUnitService {
  constructor(
    private store: Store<State>,
    private apiService: ApiService,
    private informationUnitsApiService: InformationUnitsApiService,
    private journalEntryService: JournalEntryService,
    private partnerService: PartnerService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private utilsService: UtilsService,
  ) {}

  save(infoUnit: InformationUnit, notify = false): Observable<InformationUnit> {
    const api$ = this.informationUnitsApiService.updateInfoUnit(infoUnit).pipe(share());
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
    isbookingsReview?: boolean,
    journalEntriesToDelete?,
  ) {
    if (
      InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.ASCERTAINED ||
      (journalEntries &&
        ((journalEntries.isFormChanged && infoUnit.refObjectId === journalEntries.value[0].refObjectId) ||
          infoUnit.refObjectId !== (journalEntries.value[0] && journalEntries.value[0].refObjectId)))
    ) {
      const filteredJournalEntries = journalEntries.value
        .filter((item) => item.debitPositions[0])
        .filter((item) => item.debitPositions[0].bookingAccountId)
        .filter((item) => item.debitPositions[0].amount)
        .filter((item) => item.status !== JournalEntryStatus.EXPORTED)
        .map((item) => {
          const { refObjectId, category } = infoUnit;
          // const newItem = { ...item, refObjectId };
          // const target = this.isCategoryDirectionReversed(category)
          //   ? newItem.debitPositions[0]
          //   : newItem.creditPositions[0];
          // target.bookingAccountId = partner?.bookingAccountId ?? null;

          return {
            ...item,
            refObjectId,
            category: {
              ...(this.isCategoryDirectionReversed(category)
                ? item.debitPositions[0]
                : item.creditPositions[0]),
              bookingAccountId: partner?.bookingAccountId ?? null,
            },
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
              category: {
                ...(this.isCategoryDirectionReversed(category)
                  ? item.debitPositions[0]
                  : item.creditPositions[0]),
                bookingAccountId: partner?.bookingAccountId ?? null,
              },
            };
          });
      }

      if (filteredJournalEntries.length) {
        const scheduledJournalEntries = filteredJournalEntries.filter((entry) => entry?.isRecurring);
        const regularJournalEntries = filteredJournalEntries.filter((entry) => !entry?.isRecurring);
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
          const createScheduledJournalEntries = { createScheduledDTOList: scheduledJournalEntriesData };
          this.paymentInstanceFacadeService.createScheduledPaymentInstance(
            infoUnit.id,
            createScheduledJournalEntries,
          );
        }

        if (regularJournalEntries.length) {
          let scheduledJournalEntriesToUpdate;
          const journalEntriesToCreate = regularJournalEntries.filter((entry) => !entry.id);
          const journalEntriesToUpdate = regularJournalEntries.filter((entry) => !!entry.id);
          const regularPaymentInstanceId = infoUnit.accounting?.regularPaymentInstanceId;
          const scheduledJournalEntriesIds = infoUnit.accounting?.scheduledPaymentInstanceIds;
          const journalEntriesData = { journalEntriesToCreate, journalEntriesToUpdate };

          if (scheduledJournalEntriesIds) {
            scheduledJournalEntriesToUpdate = journalEntriesToUpdate?.filter((entry) =>
              scheduledJournalEntriesIds?.includes(entry?.paymentInstanceId),
            );
          }
          if (scheduledJournalEntriesToUpdate?.length) {
            this.paymentInstanceFacadeService.updateScheduledPymentInstance(
              scheduledJournalEntriesToUpdate,
              filteredRemovedJournalEntries,
            );
          }
          if (regularPaymentInstanceId) {
            this.paymentInstanceFacadeService.updatePymentInstance(
              regularPaymentInstanceId,
              {
                journalEntriesToCreate,
                journalEntriesToUpdate,
                journalEntriesToDelete: filteredRemovedJournalEntries,
              },
              isbookingsReview,
            );
          } else if (!scheduledJournalEntriesToUpdate?.length) {
            this.paymentInstanceFacadeService.createRegularPaymentInstance(infoUnit.id, journalEntriesData);
          }
        }
      }
    }
  }

  deleteJournalEntries(journalEntryIds: number[]): Promise<boolean> {
    return this.journalEntryService.deleteJournalEntries(journalEntryIds);
  }

  deleteInfoUnit(id: number): Observable<InformationUnit> {
    const api$ = this.informationUnitsApiService.deleteInfoUnit(id).pipe(share());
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
}
