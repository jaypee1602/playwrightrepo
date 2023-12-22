import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';
import { catchError, map, mergeMap, switchMap } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { RefObjActions } from '@app/store/entities/refObjects';
import { PartnersApiService } from '@app/shared/services/api';
import { TranslateService } from '@ngx-translate/core';
import { PartnersActions } from './partners.actions';

@Injectable()
export class PartnersEffects {
  loadPartners$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PartnersActions.PartnersLoad),
      mergeMap(() => this.partnersApiService.getPartners()),
      map((partners) => PartnersActions.PartnersLoadSuccess({ partners })),
      catchError((error) => of(PartnersActions.PartnersLoadFail({ error }))),
    ),
  );

  upsertPartner$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PartnersActions.UpsertPartner),
      switchMap(({ partner }) =>
        this.partnersApiService.upsertPartner(partner).pipe(
          map((updatedPartner) =>
            PartnersActions.UpsertPartnerSuccess({
              partner: updatedPartner,
              successMessage: this.translate.instant('views.notifications.updatePartnerSuccess'),
            }),
          ),
          catchError((error) => of(PartnersActions.UpsertPartnerFail({ error }))),
        ),
      ),
    ),
  );

  deletePartner$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PartnersActions.DeletePartner),
      mergeMap(({ id }) =>
        this.partnersApiService.deletePartner(id).pipe(
          map(() =>
            PartnersActions.DeletePartnerSuccess({
              id,
              successMessage: this.translate.instant('views.notifications.partners.deleted'),
            }),
          ),
          catchError((error) => of(PartnersActions.DeletePartnerFail({ error }))),
        ),
      ),
    ),
  );

  loadCommonAccountsAfterActions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PartnersActions.UpsertPartnerSuccess, PartnersActions.DeletePartnerSuccess),
      map(() => RefObjActions.loadCommonAccounts()),
    ),
  );

  constructor(
    private actions$: Actions,
    private partnersApiService: PartnersApiService,
    private translate: TranslateService,
  ) {}
}
