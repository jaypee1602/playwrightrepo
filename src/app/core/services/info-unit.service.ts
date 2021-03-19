import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { ApiService } from '@app/core/services/api.service';
import { concatMap, share, switchMap } from 'rxjs/operators';
import { InfoUnitsActions } from '@app/core/entities/infoUnits';
import * as unifiedProcessViewActions from '@app/features/unifiedProcessView/unifiedProcessView.actions';
import { zip, from } from 'rxjs';
import { EntityActions } from '@app/core/entities';
import {
  Categories,
  JournalEntryStatus,
  PartnerType,
  InfoUnitStatus,
} from '@app/core/models';
import { PartnersActions } from '@app/core/entities/partners';

@Injectable({
  providedIn: 'root',
})
export class InfoUnitService {
  constructor(private store: Store<State>, private apiService: ApiService) {}

  save(infoUnit) {
    const api$ = this.apiService.updateInfoUnit(infoUnit).pipe(share());
    api$.subscribe(
      (response) =>
        this.store.dispatch(
          InfoUnitsActions.InfoUnitUpdateSuccess({ infoUnit: response }),
        ),
      (error) =>
        this.store.dispatch(InfoUnitsActions.InfoUnitUpdateFail({ error })),
    );
    return api$;
  }

  saveInfoUnit(
    infoUnit,
    journalEntries,
    partner,
    isPartnerNameExist,
    status,
    settings?,
  ) {
    this.store.dispatch(InfoUnitsActions.InfoUnitUpdate());
    this.clearInfoUnitProps(infoUnit);
    if (partner.value.company && !partner.value.id && !isPartnerNameExist) {
      return this.createPartner(infoUnit, partner, journalEntries, status);
    }
    if (partner.value.id && partner.isFormChanged) {
      return this.updatePartner(infoUnit, partner, journalEntries, status);
    }
    return this.handleJournalEntries(
      infoUnit,
      journalEntries,
      partner.value,
      status,
      settings,
    );
  }

  handleJournalEntries(
    infoUnit,
    journalEntries,
    partner,
    status,
    settings = { clearJournalEntries: false },
  ) {
    const { clearJournalEntries } = settings;
    const partnerId = partner && partner.id;

    if (
      status >= InfoUnitStatus.ASCERTAINED &&
      ((journalEntries.isFormChanged &&
        infoUnit.refObjectId === journalEntries.value[0].refObjectId) ||
        infoUnit.refObjectId !==
          (journalEntries.value[0] && journalEntries.value[0].refObjectId))
    ) {
      // filter invalid positions and exported journal entries
      const filteredJournalEntries = journalEntries.value.filter(
        (item) =>
          item.debitPositions[0].bookingAccountId &&
          item.debitPositions[0].amount &&
          item.status !== JournalEntryStatus.EXPORTED,
      );
      filteredJournalEntries.forEach((item) => {
        item.creditPositions[0].bookingAccountId =
          partner && partner.bookingAccountId;
        item.refObjectId = infoUnit.refObjectId;
      });

      const journalEntryIds = filteredJournalEntries
        .filter((item) => item.id)
        .map((item) => item.id);

      if (filteredJournalEntries.length) {
        const createObservable = clearJournalEntries
          ? from(new Promise((resolve) => resolve(true)))
          : this.createJournalEntries(infoUnit.id, filteredJournalEntries);

        return createObservable.pipe(
          concatMap(() =>
            (!journalEntryIds.length
              ? from(new Promise((resolve) => resolve(true)))
              : this.deleteJournalEntries(journalEntryIds)
            ).pipe(
              concatMap(() =>
                this.save({
                  ...infoUnit,
                  partnerId,
                  status: clearJournalEntries
                    ? Math.min(
                        InfoUnitStatus.PRE_ASCERTAINED_HAS_PARTNER,
                        status,
                      )
                    : status,
                }),
              ),
            ),
          ),
        );
      }
    }

    return this.save({ ...infoUnit, partnerId, status });
  }

  deleteInfoUnit(id) {
    const api$ = this.apiService.deleteInfoUnit(id).pipe(share());
    api$.subscribe(() =>
      this.store.dispatch(InfoUnitsActions.InfoUnitDelete({ id })),
    );
    return api$;
  }

  deleteInfoUnits(infoUnits) {
    const ids = [...infoUnits].map(({ id }) => this.deleteInfoUnit(id));
    return zip(...ids);
  }

  deleteJournalEntry(entryId, infoUnitId?) {
    const api$ = this.apiService.deleteJournalEntry(entryId);
    api$.subscribe(() =>
      this.store.dispatch(
        unifiedProcessViewActions.deleteJournalEntry({ infoUnitId, entryId }),
      ),
    );
    return api$;
  }

  deleteJournalEntries(entryIds: number[]) {
    const api$ = this.apiService.deleteJournalEntries(entryIds).pipe(share());
    api$.subscribe(() =>
      this.store.dispatch(
        EntityActions.JournalEntriesActions.DeleteJournalEntries({ entryIds }),
      ),
    );
    return api$;
  }

  saveInfoUnits(infoUnitIds, fields) {
    const ids = [...infoUnitIds].map((id) => this.save({ id, ...fields }));
    return zip(...ids);
  }

  getJournalEntries(infoUnitIds) {
    const ids = [...infoUnitIds].map((entryId) =>
      this.apiService.getAllJournalEntriesByInfoUnitId(entryId),
    );
    return zip(...ids);
  }

  createJournalEntries(id, journalEntries) {
    const api$ = this.apiService
      .createJournalEntries(id, journalEntries)
      .pipe(share());
    api$.subscribe((updatedJournalEntries) => {
      if (updatedJournalEntries && updatedJournalEntries.length) {
        const mappedJournalEntries = updatedJournalEntries.map(
          (item) => item.journalEntry,
        );
        return this.store.dispatch(
          EntityActions.JournalEntriesActions.CreateNewJournalEntries({
            journalEntries: mappedJournalEntries,
          }),
        );
      }
    });
    return api$;
  }

  createPartner(infoUnit, partner, journalEntries, status) {
    const type = this.isDebtor(infoUnit.category)
      ? PartnerType.debtor
      : PartnerType.creditor;
    return this.apiService.createPartner({ ...partner.value, type }).pipe(
      switchMap((createdPartner) => {
        this.store.dispatch(
          PartnersActions.UpsertPartnerSuccess({ partner: createdPartner }),
        );
        return this.handleJournalEntries(
          infoUnit,
          journalEntries,
          createdPartner,
          status,
        );
      }),
    );
  }

  updatePartner(infoUnit, partner, journalEntries, status) {
    return this.apiService.updatePartner(partner.value).pipe(
      switchMap((updatedPartner) => {
        this.store.dispatch(
          PartnersActions.UpsertPartnerSuccess({ partner: updatedPartner }),
        );
        return this.handleJournalEntries(
          infoUnit,
          journalEntries,
          updatedPartner,
          status,
        );
      }),
    );
  }

  clearInfoUnitProps(infoUnit) {
    delete infoUnit.paymentAccount;
  }

  isDebtor(category) {
    return (
      (category && category === Categories.OUTGOING_INVOICE) ||
      category === Categories.DEBIT_CONTRACT
    );
  }

  isCategoryContract(category) {
    return (
      (category && category === Categories.CREDIT_CONTRACT) ||
      category === Categories.DEBIT_CONTRACT
    );
  }

  isCategoryTypeChanged(cat1, cat2) {
    return (
      (this.isDebtor(cat1) && !this.isDebtor(cat2)) ||
      (this.isDebtor(cat2) && !this.isDebtor(cat1))
    );
  }

  getFileDataStreamUrl(id) {
    return this.apiService.getFileDataStreamUrl(id);
  }
}
