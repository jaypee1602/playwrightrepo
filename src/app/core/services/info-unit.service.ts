import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { ApiService } from '@app/core/services/api.service';
import { share, switchMap } from 'rxjs/operators';
import { InfoUnitsActions } from '@app/core/entities/infoUnits';
import { zip } from 'rxjs';
import { Categories, JournalEntryStatus, PartnerType, InfoUnitStatus } from '@app/core/models';
import { PartnersActions } from '@app/core/entities/partners';
import { JournalEntryService } from './journal-entry.service';

@Injectable({
  providedIn: 'root',
})
export class InfoUnitService {
  constructor(
    private store: Store<State>,
    private apiService: ApiService,
    private journalEntryService: JournalEntryService,
  ) {}

  save(infoUnit, notify = false) {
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
    isPartnerNameExist,
    status,
    settings: { notify?: boolean } = { notify: false },
  ) {
    this.store.dispatch(InfoUnitsActions.InfoUnitUpdate());
    const target = { ...infoUnit, paymentAccount: undefined };
    if (partner.value.company && !partner.value.id && !isPartnerNameExist) {
      return this.createPartner(target, partner, journalEntries, status, settings.notify);
    }
    if (partner.value.id && partner.isFormChanged) {
      return this.updatePartner(target, partner, journalEntries, status, settings.notify);
    }
    return this.handleJournalEntries(target, journalEntries, partner.value, status, settings.notify);
  }

  async handleJournalEntries(infoUnit, journalEntries, partner, status, notify = false) {
    const partnerId = partner && partner.id;

    if (
      status >= InfoUnitStatus.ASCERTAINED &&
      journalEntries &&
      ((journalEntries.isFormChanged && infoUnit.refObjectId === journalEntries.value[0].refObjectId) ||
        infoUnit.refObjectId !== (journalEntries.value[0] && journalEntries.value[0].refObjectId))
    ) {
      // filter invalid positions and exported journal entries
      const filteredJournalEntries = journalEntries.value
        .filter(
          (item) =>
            item.debitPositions[0].bookingAccountId &&
            item.debitPositions[0].amount &&
            item.status !== JournalEntryStatus.EXPORTED,
        )
        .map((item) => {
          const { refObjectId } = infoUnit;
          const newItem = { ...item, refObjectId };
          newItem.creditPositions[0].bookingAccountId = partner?.bookingAccountId ?? null;
          return newItem;
        });

      if (filteredJournalEntries.length) {
        const newJournalEntries = filteredJournalEntries.filter((entry) => !entry.id);
        const existingJournalEntries = filteredJournalEntries.filter((entry) => !!entry.id);

        if (newJournalEntries.length) {
          await this.journalEntryService.createJournalEntriesByInfoUnitId(newJournalEntries, infoUnit.id);
        }

        if (existingJournalEntries.length) {
          await this.journalEntryService.updateJournalEntries(existingJournalEntries);
        }
      }
    }

    return this.save({ ...infoUnit, partnerId, status }, notify);
  }

  deleteJournalEntries(journalEntryIds: number[]) {
    return this.journalEntryService.deleteJournalEntries(journalEntryIds);
  }

  deleteInfoUnit(id, notify = false) {
    const api$ = this.apiService.deleteInfoUnit(id).pipe(share());
    api$.subscribe(() => this.store.dispatch(InfoUnitsActions.InfoUnitDelete({ id })));
    return api$;
  }

  deleteInfoUnits(infoUnits, notify = false) {
    const ids = infoUnits.map(({ id }) => this.deleteInfoUnit(id));
    return zip(...ids);
  }

  saveInfoUnits(infoUnitIds, fields) {
    const ids = infoUnitIds.map((id) => this.save({ id, ...fields }));
    return zip(...ids);
  }

  createPartner(infoUnit, partner, journalEntries, status, notify = false) {
    const type = this.isDebtor(infoUnit.category) ? PartnerType.debtor : PartnerType.creditor;
    return this.apiService.createPartner({ ...partner.value, type }).pipe(
      switchMap((createdPartner) => {
        this.store.dispatch(PartnersActions.UpsertPartnerSuccess({ partner: createdPartner }));
        return this.handleJournalEntries(infoUnit, journalEntries, createdPartner, status, notify);
      }),
    );
  }

  updatePartner(infoUnit, partner, journalEntries, status, notify = false) {
    return this.apiService.updatePartner(partner.value).pipe(
      switchMap((updatedPartner) => {
        this.store.dispatch(PartnersActions.UpsertPartnerSuccess({ partner: updatedPartner }));
        return this.handleJournalEntries(infoUnit, journalEntries, updatedPartner, status, notify);
      }),
    );
  }

  isDebtor(category) {
    return (category && category === Categories.OUTGOING_INVOICE) || category === Categories.DEBIT_CONTRACT;
  }

  isCategoryContract(category) {
    return category === Categories.CREDIT_CONTRACT || category === Categories.DEBIT_CONTRACT;
  }

  isCategoryImportantDocument(category) {
    return category === Categories.IMPORTANT_DOCUMENT;
  }

  isCategoryTypeChanged(cat1, cat2) {
    return (this.isDebtor(cat1) && !this.isDebtor(cat2)) || (this.isDebtor(cat2) && !this.isDebtor(cat1));
  }

  getFileDataStreamUrl(id) {
    return this.apiService.getFileDataStreamUrl(id);
  }
}
