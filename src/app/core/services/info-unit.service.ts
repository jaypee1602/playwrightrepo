import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { ApiService } from '@app/core/services/api.service';
import { share } from 'rxjs/operators';
import { InfoUnitsActions } from '@app/core/entities/infoUnits';
import { zip } from 'rxjs';
import { Categories, JournalEntryStatus, InfoUnitStatus, InformationUnit } from '@app/core/models';
import { PartnerService } from '@app/core/services/partner.service';
import { EntityActions } from '@app/core/entities';
import { JournalEntryService } from './journal-entry.service';

@Injectable({
  providedIn: 'root',
})
export class InfoUnitService {
  constructor(
    private store: Store<State>,
    private apiService: ApiService,
    private journalEntryService: JournalEntryService,
    private partnerService: PartnerService,
  ) {
    this.store.dispatch(EntityActions.InfoUnitsActions.loadInfoUnits());
  }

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
    let newPartner;
    if (partner.value?.company && !partner.value?.id && !isPartnerNameExist) {
      newPartner = await this.partnerService.createPartnerOnInfoUnitSaving(partner.value, target);
    }
    if (partner.value?.id && partner.isFormChanged) {
      newPartner = await this.partnerService.updatePartnerOnInfoUnitSaving(partner.value);
    }
    return this.handleJournalEntries(
      target,
      journalEntries,
      newPartner || partner.value,
      status,
      settings.notify,
    );
  }

  async handleJournalEntries(infoUnit: InformationUnit, journalEntries, partner, status, notify = false) {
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
            item.debitPositions[0] &&
            item.debitPositions[0].bookingAccountId &&
            item.debitPositions[0].amount &&
            item.status !== JournalEntryStatus.EXPORTED,
        )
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

  deleteInfoUnit(id) {
    const api$ = this.apiService.deleteInfoUnit(id).pipe(share());
    api$.subscribe(() => this.store.dispatch(InfoUnitsActions.InfoUnitDelete({ id })));
    return api$;
  }

  deleteInfoUnits(infoUnits) {
    const ids = infoUnits.map(({ id }) => this.deleteInfoUnit(id));
    return zip(...ids);
  }

  saveInfoUnits(infoUnitIds, fields) {
    const ids = infoUnitIds.map((id) => this.save({ id, ...fields }));
    return zip(...ids);
  }

  isDebtor(category) {
    return this.partnerService.isDebtor(category);
  }

  isCategoryContract(category) {
    return category === Categories.CREDIT_CONTRACT || category === Categories.DEBIT_CONTRACT;
  }

  isCategoryApplicableForReverseCharge(category) {
    return category === Categories.CREDIT_CONTRACT || category === Categories.INCOMING_INVOICE;
  }

  isCategoryDirectionReversed(category) {
    return category === Categories.DEBIT_CONTRACT || category === Categories.OUTGOING_INVOICE;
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
