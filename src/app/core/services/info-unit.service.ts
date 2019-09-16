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

  saveWithPartner(infoUnit, journalEntries, partner, isPartnerNameExist) {
    if (partner.value.name && !partner.value.id && !isPartnerNameExist) {
      return this.apiService.createPartner(partner.value).pipe(
        concatMap(result => {
            this.store.dispatch(PartnersActions.UpsertPartnerSuccess({partner: result}));
            return this.handleJournalEntries(infoUnit, journalEntries, result.id);
          }
        )
      );
    } else if (partner.value.id && partner.isFormChanged) {
      return this.apiService.updatePartner(partner.value).pipe(
        concatMap(result => {
            this.store.dispatch(PartnersActions.UpsertPartnerSuccess({partner: result}));
            return this.handleJournalEntries(infoUnit, journalEntries, partner.value.id);
          }
        )
      );
    } else {
      return this.handleJournalEntries(infoUnit, journalEntries, partner.value.id);
    }
  }

  handleJournalEntries(infoUnit, journalEntries, partnerId) {
    if (infoUnit.status === 200 && journalEntries.isFormChangedAndValid) {
      if (infoUnit.accounting.bookingIds && infoUnit.accounting.bookingIds.length) {
        return this.deleteJournalEntries(infoUnit.id, infoUnit.accounting.bookingIds).pipe(
          concatMap(() => this.createJournalEntries(infoUnit.id, journalEntries.value).pipe(
            concatMap(() => this.save({...infoUnit}))
          ))
        );
      } else {
        return this.createJournalEntries(infoUnit.id, journalEntries.value).pipe(
          concatMap(() => this.save({...infoUnit}))
        );
      }
    } else {
      return this.save({...infoUnit, partnerId});
    }
  }

  proceed(infoUnit, partner, isPartnerNameExist, status) {
    if (partner.value.name && !partner.value.id && !isPartnerNameExist) {
      return this.apiService.createPartner(partner.value).pipe(
        concatMap(result => {
            this.store.dispatch(PartnersActions.UpsertPartnerSuccess({partner: result}));
            return this.save({...infoUnit, partnerId: result.id, status});
          }
        )
      );
    } else if (partner.value.id && partner.isFormChanged) {
      return this.apiService.updatePartner(partner.value).pipe(
        concatMap(result => {
            this.store.dispatch(PartnersActions.UpsertPartnerSuccess({partner: result}));
            return this.save({...infoUnit, status});
          }
        )
      );
    } else {
      return this.save({...infoUnit, status});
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

  deleteJournalEntry(infoUnitId, entryId) {
    const api$ = this.apiService.deleteJournalEntry(infoUnitId, entryId);
    api$.subscribe(() => this.store.dispatch(unifiedProcessViewActions.deleteJournalEntry({infoUnitId, entryId})));
    return api$;
  }

  deleteJournalEntries(infoUnitId, entryIds) {
    return this.apiService.deleteJournalEntries(infoUnitId, entryIds);
  }

  createJournalEntries(id, journalEntries) {
    console.log('journalEntries', journalEntries);

    const aa = {
      debitPositions: [
          {amount: 100, account: 70005, serviceDateStart: '2019-08-30'},
          {amount: 19, account: 1406, serviceDateStart: '2019-08-30'}
        ],
      creditPositions: [
          {amount: 119, account: 70015, serviceDateStart: '2019-08-30'}
        ],
      currency: 'EUR'
    };

    const c = {
      debitPositions: [{amount: 132, account: 1, serviceDateStart: '2019-08-30'}],
      creditPositions: [{amount: 132, account: 2, serviceDateStart: '2019-08-30'}],
      currency: 'EUR'
    };

    return this.apiService.createJournalEntries(id, journalEntries);
  }

}
