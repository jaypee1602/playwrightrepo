import {Injectable} from '@angular/core';
import {NotificationService} from '../../services/notification.service';
import {map, filter} from 'rxjs/operators';
import {Actions, createEffect, Effect, ofType} from '@ngrx/effects';
import {InfoUnitsActions} from './infoUnits.actions';
import {InformationUnit} from '../../models';
import {Store} from '@ngrx/store';
import {State} from '../../../core/store';
import {of} from 'rxjs';


@Injectable()
export class InfoUnitsEffects {

  constructor(
    private notificationService: NotificationService,
    private actions$: Actions,
    private store: Store<State>,
  ) {
  }

  infoUnitUpdate$ = createEffect(() => this.actions$.pipe(
    ofType(InfoUnitsActions.InfoUnitUpdate),
    map(({ infoUnit }) => {
      if (this.isStatusHigherThanAllowedToUser(infoUnit)) {
        return InfoUnitsActions.InfoUnitStatusBumped({ infoUnit });
      }
    }),
    filter(action => !!action)
    )
  );

  @Effect({dispatch: false})
  infoUnitStatusBumped$ = this.actions$.pipe(
    ofType(InfoUnitsActions.InfoUnitStatusBumped),
    map(() => {
      this.notificationService.celebrate('Congratulations, you have ended your job with Info Unit');
      return of({});
    })
  );

  // TODO: implement the current user rights check to ensure it could view the infoUnits with status > 200
  isStatusHigherThanAllowedToUser(infoUnit: InformationUnit): boolean {
    return infoUnit.status === 200;
  }

}
