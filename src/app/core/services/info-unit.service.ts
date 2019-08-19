import {Injectable} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {ApiService} from '@app/core/services/api.service';
import {EntityActions} from '@app/core/entities';
import {ofType} from '@ngrx/effects';
import {catchError, flatMap, share, tap} from 'rxjs/operators';
import {InfoUnitsActions} from '@app/core/entities/infoUnits';
import {of} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InfoUnitService {

  constructor(
    private store: Store<State>,
    private apiService: ApiService
  ) { }

  save(infoUnit) {
    // const {partner} = infoUnit;

    // use partner service
    // this.store.dispatch(EntityActions.PartnersActions.UpsertPartner({partner}));

    const api$ = this.apiService.updateInfoUnit(infoUnit).pipe(share());
    api$.subscribe(response => this.store.dispatch(InfoUnitsActions.InfoUnitUpdate({infoUnit: response})));
    return api$;
  }

  proceed(infoUnit, status) {
    return this.save({...infoUnit, status });
  }

  delete({ id }) {
    const api$ =  this.apiService.deleteInfoUnit(id).pipe(share());
    api$.subscribe(() => this.store.dispatch(InfoUnitsActions.InfoUnitDelete({id})));

    return api$;
  }

  comment({id}, note) {
    const api$ = this.apiService.commentInfoUnit(id, note).pipe(share());
    api$.subscribe(response => this.store.dispatch(InfoUnitsActions.InfoUnitUpdate({infoUnit: response})));

    return api$;
  }

}
