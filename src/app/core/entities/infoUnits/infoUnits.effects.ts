import {Injectable} from '@angular/core';
import {NotificationService} from '@app/core/services/notification.service';
import {of} from 'rxjs';
import {map, switchMap, flatMap, catchError} from 'rxjs/operators';
import {Actions, createEffect, Effect, ofType} from '@ngrx/effects';
import {InfoUnitsActions} from './infoUnits.actions';
import {ApiService} from '@app/core/services/api.service';
import {InformationUnit} from '../../models';


const min = 0;
const max = 600;

@Injectable()
export class InfoUnitsEffects {

  constructor(
    private notificationService: NotificationService,
    private actions$: Actions,
    private apiService: ApiService
  ) {
  }

  loadInformationUnits$ = createEffect(() => this.actions$.pipe(
    ofType(InfoUnitsActions.loadInfoUnits),
    flatMap(() => this.apiService.getInformationUnitsForStatusRange(min, max).pipe(
      map(infoUnits => InfoUnitsActions.loadInfoUnitsSuccess({infoUnits})),
      catchError(errorData =>
        of(InfoUnitsActions.loadInfoUnitsFail({error: errorData.error && errorData.error.message || errorData.message || errorData})))
    ))
  ));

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

  @Effect({dispatch: false})
  infoUnitStatusBumped$ = this.actions$.pipe(
    ofType(InfoUnitsActions.InfoUnitStatusBumped),
    switchMap(() => {
      this.notificationService.celebrate('Congratulations, you have ended your job with Info Unit');
      return of({});
    })
  );

  // TODO: implement the current user rights check to ensure it could view the infoUnits with status > 200
  isStatusHigherThanAllowedToUser(infoUnit: InformationUnit): boolean {
    return infoUnit.status === 200;
  }

}
