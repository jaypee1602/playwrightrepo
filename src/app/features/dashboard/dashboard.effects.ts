import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {switchMap, concatMap, map, catchError} from 'rxjs/operators';
import {ApiService} from '@app/core/services';
import {EntityActions} from '@app/core/entities';
import * as actions from './dashboard.actions';
import {of} from 'rxjs';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import * as FileUploadActions from '@app/core/store/file-upload/file-upload.actions';

const min = 0;
const max = 600;

@Injectable()
export class DashboardEffects {

  loadInformationUnits$ = createEffect(() => this.actions$.pipe(
    ofType(actions.loadInformationUnits),
    switchMap(() => this.apiService.getInformationUnitsForStatusRange(min, max)),
    concatMap(infoUnits => [
      EntityActions.InfoUnitsActions.InfoUnitsLoad({infoUnits}),
      actions.loadInformationUnitsSuccess({infoUnits})
    ])
  ));

  uploadFileSuccess$ = createEffect(() => this.actions$.pipe(
    ofType(FileUploadActions.uploadFilesSuccess),
    map(() => actions.loadInformationUnits())
  ));

  getBatchTotalAmountAccounts$ = createEffect(() => this.actions$.pipe(
    ofType(actions.BatchTotalAmountAccounts),
    switchMap(({refObjectIds, startDate, endDate, provideMonthAmounts}) =>
      this.apiService.getBatchTotalAmountAccounts(refObjectIds, startDate, endDate, provideMonthAmounts).pipe(
        map(totalAmountAccounts => actions.BatchTotalAmountAccountsSuccess({totalAmountAccounts})),
        catchError(error => of(actions.BatchTotalAmountAccountsFail({error})))
      ))
  ));

  constructor(
    private store: Store<State>,
    private actions$: Actions,
    private apiService: ApiService
  ) {
  }

}
