import { Injectable } from '@angular/core';
import { NotificationService } from '@app/core/services/notification.service';
import { of } from 'rxjs';
import { map, switchMap, mergeMap, catchError, tap } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ApiService } from '@app/core/services/api.service';
import { InformationUnit, InfoUnitStatusString } from '@app/core/models';
import { InformationUnitsApiService } from '@app/core/services';
import { ActivatedRoute, Router } from '@angular/router';
import { routesList } from '@app/constants';
import { InfoUnitsActions } from './infoUnits.actions';

@Injectable()
export class InfoUnitsEffects {
  constructor(
    private notificationService: NotificationService,
    private actions$: Actions,
    private apiService: ApiService,
    private informationUnitsApiService: InformationUnitsApiService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  loadInformationUnits$ = createEffect(() =>
    this.actions$.pipe(
      ofType(InfoUnitsActions.loadInfoUnits),
      mergeMap((infoUnitStatus) =>
        this.informationUnitsApiService
          .getInformationUnitsForStatusRange(
            infoUnitStatus?.min,
            infoUnitStatus?.max,
            infoUnitStatus?.page,
            infoUnitStatus?.size,
            infoUnitStatus?.sort,
            infoUnitStatus?.statusId,
            infoUnitStatus?.category,
            infoUnitStatus?.refObjectId,
            infoUnitStatus?.userId,
            infoUnitStatus?.partnerId,
          )
          .pipe(
            map((infoUnits) => InfoUnitsActions.loadInfoUnitsSuccess({ infoUnits })),
            catchError((error) => of(InfoUnitsActions.loadInfoUnitsFail({ error }))),
          ),
      ),
    ),
  );

  redirectAfterDeleteInfoUnit$ = createEffect(() =>
    this.actions$.pipe(
      ofType(InfoUnitsActions.InfoUnitDelete),
      map(() => InfoUnitsActions.InfoUnitUnSelect()),
      tap(() => {
        this.router.navigate([routesList.unifiedProcessView], {
          queryParams: {
            page: this.route.snapshot.queryParams.page,
            size: this.route.snapshot.queryParams.size,
          },
        });
      }),
    ),
  );

  loadInformationUnitsLatest$ = createEffect(() =>
    this.actions$.pipe(
      ofType(InfoUnitsActions.loadInfoUnitsLatestPage),
      mergeMap((infoUnitStatus) =>
        this.informationUnitsApiService
          .getPageByInfoUnitId(infoUnitStatus?.min, infoUnitStatus?.max, infoUnitStatus?.infoUnitId)
          .pipe(
            map((infoUnits) => InfoUnitsActions.loadInfoUnitsSuccess({ infoUnits })),
            catchError((error) => of(InfoUnitsActions.loadInfoUnitsFail({ error }))),
          ),
      ),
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

  // TODO: uncomment when we would use celebration
  // infoUnitUpdate$ = createEffect(() => this.actions$.pipe(
  //   ofType(InfoUnitsActions.InfoUnitUpdate),
  //   map(({ infoUnit }) => {
  //     if (this.isStatusHigherThanAllowedToUser(infoUnit)) {
  //       return InfoUnitsActions.InfoUnitStatusBumped({ infoUnit });
  //     }
  //   }),
  //   filter(action => !!action)
  //   )
  // );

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

  // TODO: implement the current user rights check to ensure it could view the infoUnits with status > 200
  isStatusHigherThanAllowedToUser(infoUnit: InformationUnit): boolean {
    return infoUnit.status === InfoUnitStatusString.ASCERTAINED;
  }
}
