import {Injectable} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {ApiService} from '@app/core/services/api.service';
import {share, switchMap} from 'rxjs/operators';
import {InfoUnitsActions} from '@app/core/entities/infoUnits';
import {PartnersActions} from '@app/core/entities/partners/partners.actions';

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

  saveWithPartner(infoUnit, isPartnerNameExist) {
    const {partner} = infoUnit;
    if (partner.name && !partner.id && !isPartnerNameExist) {
      return this.apiService.createPartner(partner).pipe(
        switchMap(result => {
            this.store.dispatch(PartnersActions.UpsertPartnerSuccess({partner: result}));
            return this.save({...infoUnit, partnerId: result.id});
          }
        )
      );
    } else {
      return this.save({...infoUnit, partnerId: partner.id});
    }
  }

  proceed(infoUnit, status) {
    return this.save({...infoUnit, status});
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

}
