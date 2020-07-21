import {Injectable} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {ApiService} from '@app/core/services/api.service';
import {concatMap, share, switchMap} from 'rxjs/operators';
import {InfoUnitsActions} from '@app/core/entities/infoUnits';
import * as unifiedProcessViewActions from '@app/features/unifiedProcessView/unifiedProcessView.actions';
import {getCopyDetailsForm} from '@app/features/unifiedProcessView/unifiedProcessView.selectors';
import {zip} from 'rxjs';
import {EntityActions} from '@app/core/entities';
import {Categories, PartnerType} from '@app/core/models';
import {PartnersActions} from '@app/core/entities/partners';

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
    if (partner.value.name && !partner.value.id && !isPartnerNameExist) {
      return this.createPartner(infoUnit, partner, journalEntries, status);
    } else if (partner.value.id && partner.isFormChanged) {
      return this.updatePartner(infoUnit, partner, journalEntries, status);
    } else {
      return this.handleJournalEntries(infoUnit, journalEntries, partner.value, status);
    }
  }

  handleJournalEntries(infoUnit, journalEntries, partner, status) {

    const partnerId = partner && partner.id;

    if (status === 200 && ((journalEntries.isFormChanged && (infoUnit.refObjectId === journalEntries.value[0].refObjectId)) ||
      (infoUnit.refObjectId !== journalEntries.value[0].refObjectId))) {

      const filteredJournalEntries = journalEntries.value.filter(item =>
        item.debitPositions[0].bookingAccountId && item.debitPositions[0].amount);
      filteredJournalEntries.forEach(item => {
        item.creditPositions[0].bookingAccountId = partner && partner.bookingAccountId;
        item.refObjectId = infoUnit.refObjectId;
      });

      const journalEntryIds = filteredJournalEntries.filter(item => item.id).map(item => item.id);
      if (journalEntryIds && journalEntryIds.length) {
        return this.createJournalEntries(infoUnit.id, filteredJournalEntries).pipe(
          concatMap(() => this.deleteJournalEntries(journalEntryIds).pipe(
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

  deleteJournalEntries(entryIds: number[]) {
    const api$ = this.apiService.deleteJournalEntries(entryIds).pipe(share());
    api$.subscribe(() => this.store.dispatch(EntityActions.JournalEntriesActions.DeleteJournalEntries({entryIds})));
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
    api$.subscribe(updatedJournalEntries => {
      if (updatedJournalEntries && updatedJournalEntries.length) {
        const mappedJournalEntries = updatedJournalEntries.map(item => item.journalEntry);
        return this.store.dispatch(EntityActions.JournalEntriesActions.CreateNewJournalEntries({journalEntries: mappedJournalEntries}));
      }
    });
    return api$;
  }

  setCopyDetailsForm(detailsForm) {
    this.store.dispatch(unifiedProcessViewActions.setCopyDetailsForm({detailsForm}));
  }

  get copyDetailsForm() {
    return this._copyDetailsForm;
  }

  createPartner(infoUnit, partner, journalEntries, status) {
    const isDebtor = this.isCategoryOutgoing(infoUnit.category);
    const type = isDebtor ? PartnerType.debtor : PartnerType.creditor;
    return this.apiService.createPartner({...partner.value, type}).pipe(
      switchMap(createdPartner => {
          this.store.dispatch(PartnersActions.UpsertPartnerSuccess({partner: createdPartner}));
          return this.handleJournalEntries(infoUnit, journalEntries, createdPartner, status);
        }
      )
    );
  }

  updatePartner(infoUnit, partner, journalEntries, status) {
    return this.apiService.updatePartner(partner.value).pipe(
      switchMap(updatedPartner => {
          this.store.dispatch(PartnersActions.UpsertPartnerSuccess({partner: updatedPartner}));
          return this.handleJournalEntries(infoUnit, journalEntries, updatedPartner, status);
        }
      )
    );
  }

  clearInfoUnitProps(infoUnit) {
    delete infoUnit.paymentAccountId;
  }

  getAllCostCenters(refObjectId) {
    this.store.dispatch(EntityActions.CostCentersActions.CostCentersLoad({refObjectId}));
  }

  isCategoryOutgoing(category) {
    return category && category === Categories.OUTGOING_INVOICE;
  }

}
