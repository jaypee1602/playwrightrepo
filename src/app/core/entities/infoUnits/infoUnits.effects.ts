import { Store } from '@ngrx/store';
import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import {catchError, exhaustMap, map, tap} from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';

import { ApiService } from '@app/core/services';
import { InfoUnitsActions } from './infoUnits.actions';
import {EntityActions} from '@app/core/entities';



@Injectable()
export class InfoUnitsEffects {

  // loadInformationUnits2$ = createEffect(() => this.actions$.pipe(
  //   ofType(InfoUnitsActions.InfoUnitsLoadSuccess),
  //   map(({ infoUnits }) => {
  //     const partners = infoUnits.map(io => io.partner).filter(partner => !!partner);
  //     return EntityActions.PartnersActions.PartnersLoadSuccess({ partners });
  //   }),
  // ));

  constructor(
    private actions$: Actions,
    private store: Store<any>
  ) {}

}
