import {Injectable} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {ApiService} from '@app/core/services/api.service';
import {share, concatMap} from 'rxjs/operators';
import {InfoUnitsActions} from '@app/core/entities/infoUnits';
import {PartnersActions} from '@app/core/entities/partners/partners.actions';
import * as unifiedProcessViewActions from '@app//features/unifiedProcessView/unifiedProcessView.actions';

@Injectable({
  providedIn: 'root'
})
export class InfoUnitService {

  constructor(
    private store: Store<State>,
    private apiService: ApiService
  ) {
  }

  save(infoUnit) {
    const api$ = this.apiService.updateInfoUnit(infoUnit).pipe(share());
    api$.subscribe(response => this.store.dispatch(InfoUnitsActions.InfoUnitUpdate({infoUnit: response})));
    return api$;
  }

  saveInfoUnit(infoUnit, journalEntries, partner, isPartnerNameExist, status) {
    if (partner.value.name && !partner.value.id && !isPartnerNameExist) {
      return this.apiService.createPartner(partner.value).pipe(
        concatMap(result => {
            this.store.dispatch(PartnersActions.UpsertPartnerSuccess({partner: result}));
            return this.handleJournalEntries(infoUnit, journalEntries, result.id, status);
          }
        )
      );
    } else if (partner.value.id && partner.isFormChanged) {
      return this.apiService.updatePartner(partner.value).pipe(
        concatMap(result => {
            this.store.dispatch(PartnersActions.UpsertPartnerSuccess({partner: result}));
            return this.handleJournalEntries(infoUnit, journalEntries, partner.value.id, status);
          }
        )
      );
    } else {
      return this.handleJournalEntries(infoUnit, journalEntries, partner.value.id, status);
    }
  }

  handleJournalEntries(infoUnit, journalEntries, partnerId, status) {
    if (status === 200 && journalEntries.isFormChangedAndValid) {
      if (infoUnit.accounting.bookingIds && infoUnit.accounting.bookingIds.length) {
        return this.deleteJournalEntries(infoUnit.id, infoUnit.accounting.bookingIds).pipe(
          concatMap(() => this.createJournalEntries(infoUnit.id, journalEntries.value).pipe(
            concatMap(() => this.save({...infoUnit, status}))
          ))
        );
      } else {
        return this.createJournalEntries(infoUnit.id, journalEntries.value).pipe(
          concatMap(() => this.save({...infoUnit, status}))
        );
      }
    } else {
      return this.save({...infoUnit, partnerId, status});
    }
  }

  delete({id}) {
    const api$ = this.apiService.deleteInfoUnit(id).pipe(share());
    api$.subscribe(() => this.store.dispatch(InfoUnitsActions.InfoUnitDelete({id})));
    return api$;
  }

  comment({id}, note) {
    const api$ = this.apiService.commentInfoUnit(id, note).pipe(share());
    api$.subscribe(response => this.store.dispatch(InfoUnitsActions.InfoUnitUpdate({infoUnit: response})));
    return api$;
  }

  deleteJournalEntry(entryId) {
    const api$ = this.apiService.deleteJournalEntry(entryId);
    api$.subscribe(() => this.store.dispatch(unifiedProcessViewActions.deleteJournalEntry({entryId})));
    return api$;
  }

  deleteJournalEntries(infoUnitId, entryIds) {
    return this.apiService.deleteJournalEntries(infoUnitId, entryIds);
  }

  createJournalEntries(id, journalEntries) {
    return this.apiService.createJournalEntries(id, journalEntries);
  }

}
