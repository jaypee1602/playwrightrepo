import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {catchError, map, switchMap} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {ApiService} from '@app/core/services';
import {PartnersActions} from './partners.actions';

@Injectable()
export class PartnersEffects {

  loadPartners$ = createEffect(() => this.actions$.pipe(
    ofType(PartnersActions.PartnersLoad),
    switchMap(() => this.apiService.getPartners()),
    map((partners) => PartnersActions.PartnersLoadSuccess({ partners })),
    catchError(error => of(PartnersActions.PartnersLoadFail({error})))
  ));

  upsertPartner$ = createEffect(() => this.actions$.pipe(
    ofType(PartnersActions.UpsertPartner),
    map(({partner}) => partner),
    switchMap(partner => this.apiService.upsertPartner(partner)),
    map(partner => PartnersActions.UpsertPartnerSuccess({ partner })),
    catchError(error => of(PartnersActions.UpsertPartnerFail({error})))
  ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {
  }

}
