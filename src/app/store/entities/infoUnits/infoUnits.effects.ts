import { Injectable } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HIDDEN_WORD_ERROR_MESSAGES, routesList } from '@app/shared/constants';
import { InfoUnitStatusString, InformationUnit } from '@app/shared/models';
import { InformationUnitsApiService } from '@app/shared/services/api';
import { NotificationService } from '@app/shared/services/local/notification.service';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { EMPTY, of } from 'rxjs';
import { catchError, map, mergeMap, switchMap, tap } from 'rxjs/operators';
import { InfoUnitsActions } from './infoUnits.actions';

@Injectable()
export class InfoUnitsEffects {
  constructor(
    private notificationService: NotificationService,
    private actions$: Actions,
    private informationUnitsApiService: InformationUnitsApiService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  loadInformationUnits$ = createEffect(() =>
    this.actions$.pipe(
      ofType(InfoUnitsActions.loadInfoUnits),
      mergeMap(({ type, ...infoUnitStatus }) =>
        this.informationUnitsApiService.getInformationUnitsForStatusRange({ ...infoUnitStatus }).pipe(
          map((infoUnits) => InfoUnitsActions.loadInfoUnitsSuccess({ infoUnits })),
          catchError((error) => of(InfoUnitsActions.loadInfoUnitsFail({ error }))),
        ),
      ),
    ),
  );

  loadInformationUnitsFail$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(InfoUnitsActions.loadInfoUnitsFail),
        mergeMap((errorResponse) => {
          if (HIDDEN_WORD_ERROR_MESSAGES.some((word) => errorResponse.error.error.message.includes(word))) {
            this.router.navigate([], {
              queryParams: { page: 0 },
              queryParamsHandling: 'merge',
            });
          }
          return EMPTY;
        }),
      ),
    { dispatch: false },
  );

  redirectAfterDeleteInfoUnit$ = createEffect(() =>
    this.actions$.pipe(
      ofType(InfoUnitsActions.InfoUnitDelete),
      tap((response) => {
        this.router.navigate([routesList.unifiedProcessView], {
          queryParams: {
            page: response.isLast
              ? this.route.snapshot.queryParams.page - 1
              : this.route.snapshot.queryParams.page,
            size: this.route.snapshot.queryParams.size,
          },
        });
      }),
      map(() => InfoUnitsActions.InfoUnitUnSelect()),
    ),
  );

  loadInformationUnitById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(InfoUnitsActions.loadInfoUnitById),
      switchMap(({ infoUnitId }) =>
        this.informationUnitsApiService.getInformationUnitById(infoUnitId).pipe(
          map((infoUnit) => InfoUnitsActions.loadInfoUnitByIdSuccess({ infoUnit })),
          catchError((error) => of(InfoUnitsActions.loadInfoUnitByIdFail({ error }))),
        ),
      ),
    ),
  );

  loadSelectedInformationUnit$ = createEffect(() =>
    this.actions$.pipe(
      ofType(InfoUnitsActions.loadSelectedInfoUnit),
      switchMap(({ infoUnitId }) =>
        this.informationUnitsApiService.getInformationUnitById(infoUnitId).pipe(
          map((infoUnit) => InfoUnitsActions.loadSelectedInfoUnitSuccess({ infoUnit })),
          catchError((error) => of(InfoUnitsActions.loadSelectedInfoUnitFail({ error }))),
        ),
      ),
    ),
  );

  infoUnitStatusBumped$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(InfoUnitsActions.InfoUnitStatusBumped),
        switchMap(() => {
          this.notificationService.celebrate('views.notifications.infoUnitStatusBumped');
          return of({});
        }),
      ),
    { dispatch: false },
  );

  isStatusHigherThanAllowedToUser(infoUnit: InformationUnit): boolean {
    return infoUnit.status === InfoUnitStatusString.ASCERTAINED;
  }
}
