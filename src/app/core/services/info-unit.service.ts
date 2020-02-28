import {Injectable} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {ApiService} from '@app/core/services/api.service';
import {share, concatMap} from 'rxjs/operators';
import {InfoUnitsActions} from '@app/core/entities/infoUnits';
import {PartnersActions} from '@app/core/entities/partners/partners.actions';
import * as unifiedProcessViewActions from '@app//features/unifiedProcessView/unifiedProcessView.actions';
import {getCopyDetailsForm} from '@app/features/unifiedProcessView/unifiedProcessView.selectors';
import {zip} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InfoUnitService {

  _copyDetailsForm: any;

  constructor(
    private store: Store<State>,
    private apiService: ApiService
  ) {
    store.select(getCopyDetailsForm).subscribe(form => this._copyDetailsForm = form);
  }

  save(infoUnit) {
    const iu = infoUnit;
    if (iu.accounting) {
      iu.accounting.bookingIds = [];
    }
    const api$ = this.apiService.updateInfoUnit(iu).pipe(share());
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
    if (status === 200 && ((journalEntries.isFormChanged && (infoUnit.refObjectId === journalEntries.value[0].refObjectId)) ||
      (infoUnit.refObjectId !== journalEntries.value[0].refObjectId))) {
      const filteredJournalEntries = journalEntries.value.filter(item => item.debitPositions[0].account && item.debitPositions[0].amount);
      filteredJournalEntries.forEach(item => {
        item.creditPositions[0].account = partnerId;
        item.refObjectId = infoUnit.refObjectId;
      });
      const journalEntryIds = filteredJournalEntries.filter(item => item.id).map(item => item.id);
      if (journalEntryIds && journalEntryIds.length) {
        return this.deleteJournalEntries(journalEntryIds).pipe(
          concatMap(() => this.createJournalEntries(infoUnit.id, filteredJournalEntries).pipe(
            concatMap(() => {
              return this.save({...infoUnit, partnerId, status});
            })
          ))
        );
      } else {
        if (filteredJournalEntries && filteredJournalEntries.length > 0) {
          return this.createJournalEntries(infoUnit.id, filteredJournalEntries).pipe(
            concatMap(() => {
              return this.save({...infoUnit, partnerId, status});
            })
          );
        } else {
          return this.save({...infoUnit, partnerId, status});
        }
      }
    } else {
      return this.save({...infoUnit, partnerId, status});
    }
  }

  deleteMultiple(infoUnits) {
    infoUnits.forEach((infoUnit) => {
      const api$ = this.apiService.deleteInfoUnit(infoUnit.id).pipe(share());
      api$.subscribe(() => this.store.dispatch(InfoUnitsActions.InfoUnitDelete({id: infoUnit.id})));
      return api$;
    });
  }

  deleteJournalEntry(entryId, infoUnitId?) {
    const api$ = this.apiService.deleteJournalEntry(entryId);
    api$.subscribe(() => this.store.dispatch(unifiedProcessViewActions.deleteJournalEntry({infoUnitId, entryId})));
    return api$;
  }

  deleteJournalEntries(entryIds) {
    return this.apiService.deleteJournalEntries(entryIds);
  }

  saveInfoUnits(infoUnitIds, fields) {
    const ids = [...infoUnitIds].map(id => this.save({id, ...fields}));
    return zip(...ids);
  }

  getJournalEntries(infoUnitIds) {
    const ids = [...infoUnitIds].map(entryId => this.apiService.getAllJournalEntriesByInfoUnitId(entryId));
    return zip(...ids);
  }

  createJournalEntries(id, journalEntries) {
    return this.apiService.createJournalEntries(id, journalEntries);
  }

  setCopyDetailsForm(detailsForm) {
    this.store.dispatch(unifiedProcessViewActions.setCopyDetailsForm({detailsForm}));
  }

  get copyDetailsForm() {
    return this._copyDetailsForm;
  }

}
