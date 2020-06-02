import {Injectable} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {ApiService} from '@app/core/services/api.service';
import {share, concatMap, switchMap} from 'rxjs/operators';
import {InfoUnitsActions} from '@app/core/entities/infoUnits';
import * as unifiedProcessViewActions from '@app//features/unifiedProcessView/unifiedProcessView.actions';
import {getCopyDetailsForm} from '@app/features/unifiedProcessView/unifiedProcessView.selectors';
import {zip} from 'rxjs';
import {CreditorsActions} from '@app/core/entities/creditors';
import {DebtorsActions} from '@app/core/entities/debtors';
import {EntityActions} from '@app/core/entities';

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
    this.clearInfoUnitProps(infoUnit);
    this.handlePartnerType(partner, infoUnit);
    if (partner.value.name && !partner.value.id && !isPartnerNameExist) {
      return partner.isDebtor ?
        this.createDebtor(infoUnit, partner, journalEntries, status) : this.createCreditor(infoUnit, partner, journalEntries, status);
    } else if (partner.value.id && partner.isFormChanged) {
      return partner.isDebtor ?
        this.updateDebtor(infoUnit, partner, journalEntries, status) : this.updateCreditor(infoUnit, partner, journalEntries, status);
    } else {
      return this.handleJournalEntries(infoUnit, journalEntries, partner.value.id, status);
    }
  }

  handleJournalEntries(infoUnit, journalEntries, partnerId, status, isDebtor?) {
    const partnerIdObj = isDebtor ? {debtorId: partnerId} : {creditorId: partnerId};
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
              return this.save({...infoUnit, ...partnerIdObj, status});
            })
          ))
        );
      } else {
        if (filteredJournalEntries && filteredJournalEntries.length > 0) {
          return this.createJournalEntries(infoUnit.id, filteredJournalEntries).pipe(
            concatMap(() => {
              return this.save({...infoUnit, ...partnerIdObj, status});
            })
          );
        } else {
          return this.save({...infoUnit, ...partnerIdObj, status});
        }
      }
    } else {
      return this.save({...infoUnit, ...partnerIdObj, status});
    }
  }

  deleteInfoUnit(id) {
    const api$ = this.apiService.deleteInfoUnit(id).pipe(share());
    api$.subscribe(() => this.store.dispatch(InfoUnitsActions.InfoUnitDelete({id})));
    return api$;
  }

  deleteInfoUnits(infoUnits) {
    const ids = [...infoUnits].map(({id}) => this.deleteInfoUnit(id));
    return zip(...ids);
  }

  deleteJournalEntry(entryId, infoUnitId?) {
    const api$ = this.apiService.deleteJournalEntry(entryId);
    api$.subscribe(() => this.store.dispatch(unifiedProcessViewActions.deleteJournalEntry({infoUnitId, entryId})));
    return api$;
  }

  deleteJournalEntries(entryIds) {
    const api$ = this.apiService.deleteJournalEntries(entryIds).pipe(share());
    api$.subscribe(() => this.store.dispatch(unifiedProcessViewActions.deleteAllJournalEntries()));
    return api$;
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
    const api$ = this.apiService.createJournalEntries(id, journalEntries).pipe(share());
    api$.subscribe(() => this.store.dispatch(unifiedProcessViewActions.createNewJournalEntries()));
    return api$;
  }

  setCopyDetailsForm(detailsForm) {
    this.store.dispatch(unifiedProcessViewActions.setCopyDetailsForm({detailsForm}));
  }

  get copyDetailsForm() {
    return this._copyDetailsForm;
  }

  createCreditor(infoUnit, partner, journalEntries, status) {
    return this.apiService.createCreditor(partner.value).pipe(
      switchMap(result => {
          this.store.dispatch(CreditorsActions.UpsertCreditorSuccess({partner: result}));
          return this.handleJournalEntries(infoUnit, journalEntries, result.id, status, partner.isDebtor);
        }
      )
    );
  }

  createDebtor(infoUnit, partner, journalEntries, status) {
    return this.apiService.createDebtor(partner.value).pipe(
      switchMap(result => {
          this.store.dispatch(DebtorsActions.UpsertDebtorSuccess({partner: result}));
          return this.handleJournalEntries(infoUnit, journalEntries, result.id, status, partner.isDebtor);
        }
      )
    );
  }

  updateCreditor(infoUnit, partner, journalEntries, status) {
    return this.apiService.updateCreditor(partner.value).pipe(
      switchMap(result => {
          this.store.dispatch(CreditorsActions.UpsertCreditorSuccess({partner: result}));
          return this.handleJournalEntries(infoUnit, journalEntries, partner.value.id, status, partner.isDebtor);
        }
      )
    );
  }

  updateDebtor(infoUnit, partner, journalEntrie, status) {
    return this.apiService.updateDebtor(partner.value).pipe(
      switchMap(result => {
          this.store.dispatch(DebtorsActions.UpsertDebtorSuccess({partner: result}));
          return this.handleJournalEntries(infoUnit, journalEntrie, partner.value.id, status, partner.isDebtor);
        }
      )
    );
  }

  handlePartnerType(partner, infoUnit) {
    if (partner.isDebtor) {
      infoUnit.debtorId = partner.value.id;
      infoUnit.creditorId = null;
    } else {
      infoUnit.creditorId = partner.value.id;
      infoUnit.debtorId = null;
    }
  }

  clearInfoUnitProps(infoUnit) {
    delete infoUnit.paymentAccountId;
    delete infoUnit.partnerId;
  }

  getAllCostCenters(refObjectId) {
    this.store.dispatch(EntityActions.CostCentersActions.CostCentersLoad({refObjectId}));
  }

}
