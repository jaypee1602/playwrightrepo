import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { catchError, flatMap, map, mergeMap, switchMap } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ApiService } from '@app/core/services/api.service';
import { RefObjActions } from '@app/core/entities/refObjects';
import { PartnersActions } from './partners.actions';

@Injectable()
export class PartnersEffects {
  loadPartners$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PartnersActions.PartnersLoad),
      mergeMap(() => this.apiService.getPartners()),
      map((partners) => PartnersActions.PartnersLoadSuccess({ partners })),
      catchError((error) => of(PartnersActions.PartnersLoadFail({ error }))),
    ),
  );

  upsertPartner$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PartnersActions.UpsertPartner),
      switchMap(({ partner }) =>
        this.apiService.upsertPartner(partner).pipe(
          map((updatedPartner) =>
            PartnersActions.UpsertPartnerSuccess({ partner: updatedPartner }),
          ),
          catchError((error) =>
            of(PartnersActions.UpsertPartnerFail({ error })),
          ),
        ),
      ),
    ),
  );

  deletePartner$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PartnersActions.DeletePartner),
      flatMap(({ id }) =>
        this.apiService.deletePartner(id).pipe(
          map(() =>
            PartnersActions.DeletePartnerSuccess({
              id,
              successMessage: 'Partner removed successfully',
            }),
          ),
          catchError((error) =>
            of(PartnersActions.DeletePartnerFail({ error })),
          ),
        ),
      ),
    ),
  );

  loadCommonAccountsAfterActions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(
        PartnersActions.UpsertPartnerSuccess,
        PartnersActions.DeletePartnerSuccess,
      ),
      map(() => RefObjActions.loadCommonAccounts()),
    ),
  );

  constructor(private actions$: Actions, private apiService: ApiService) {}
}
