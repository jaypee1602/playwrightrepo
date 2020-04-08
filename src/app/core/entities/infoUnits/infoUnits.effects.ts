import {Injectable} from '@angular/core';
import {NotificationService} from '@app/core/services/notification.service';
import {map, filter, switchMap} from 'rxjs/operators';
import {Actions, createEffect, Effect, ofType} from '@ngrx/effects';
import {InfoUnitsActions} from './infoUnits.actions';
import {InformationUnit} from '../../models';
import {of} from 'rxjs';


@Injectable()
export class InfoUnitsEffects {

  constructor(
    private notificationService: NotificationService,
    private actions$: Actions,
  ) {
  }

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
