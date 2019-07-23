import {Store} from '@ngrx/store';
import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import * as actions from './unifiedProcessView.actions';
import {map, tap, withLatestFrom, flatMap, filter, switchMap, catchError} from 'rxjs/operators';
import {MatDialog} from '@angular/material';
import {ApiService} from '@app/core/services';
import {EntityActions} from '@app/core/entities';
import {getSelectedInformationUnitId, getInformationUnitsIds} from './unifiedProcessView.selectors';
import {ConfirmDialogComponent} from '@app/components/confirm-dialog/confirm-dialog.component';
import {State} from '@app/core/store';
import {of} from 'rxjs';

const min = 0;
const max = 600;

@Injectable()
export class UnifiedProcessViewEffects {

  loadInformationUnits$ = createEffect(() => this.actions$.pipe(
    ofType(actions.loadInformationUnits),
    switchMap(() => this.apiService.getInformationUnitsForStatusRange(min, max)),
    tap(infoUnits => this.store.dispatch(EntityActions.InfoUnitsActions.InfoUnitsLoadSuccess({infoUnits}))),
    map((informationUnits) => informationUnits.map(item => item.id.toString())),
    map(infoUnitsIds => actions.loadInformationUnitsSuccess({infoUnitsIds}))
  ));

  selectNextInfoUnit$ = createEffect(() => this.actions$.pipe(
    ofType(actions.selectNextInformationUnit),
    map(({order}) => order),
    withLatestFrom(
      this.store.select(getSelectedInformationUnitId),
      this.store.select(getInformationUnitsIds)
    ),
    map(([order, selectedInfoUnitId, allInfoUnitsIds]) => {

      const currIndex = allInfoUnitsIds.findIndex(id => id === selectedInfoUnitId);
      const arrLength = allInfoUnitsIds.length;
      const nextIndex = (currIndex + order + arrLength) % arrLength;
      const nextId = allInfoUnitsIds[nextIndex];
      return nextId;
    }),
    map(id => actions.selectInformationUnit({id}))
  ));

  deleteInformationUnit$ = createEffect(() => this.actions$.pipe(
    ofType(actions.deleteInformationUnit),
    withLatestFrom( this.store.select(getSelectedInformationUnitId)),
    flatMap(([action, id]) => {
      const dialogRef = this.dialog.open(ConfirmDialogComponent, {
        maxWidth: '330px',
        panelClass: 'dialog-centered',
        data: id
      });
      return dialogRef.afterClosed();
    }),
    filter(result => !!result),
    map(id => EntityActions.InfoUnitsActions.InfoUnitDelete({ id }))
  ));

  deleteInformationUnitSuccess2$ = createEffect(() => this.actions$.pipe(
    ofType(EntityActions.InfoUnitsActions.InfoUnitsDeleteSuccess),
    map( () => actions.selectNextInformationUnit({order: 1}))
  ));

  deleteInformationUnitSuccess$ = createEffect(() => this.actions$.pipe(
    ofType(EntityActions.InfoUnitsActions.InfoUnitsDeleteSuccess),
    map( ({ id }) => actions.deleteInformationUnitSuccess({ id }))
  ));

  uploadFile$ = createEffect(() => this.actions$.pipe(
    ofType(actions.uploadFile),
    map( ({uploadData}) =>  uploadData),
    flatMap(uploadData => this.apiService.uploadFiles(uploadData).pipe(
      map(() => actions.uploadFileSuccess()),
      catchError(error => of(actions.uploadFileFail({error: error.message})))
    ))
  ));

  uploadFileSuccess$ = createEffect(() => this.actions$.pipe(
    ofType(actions.uploadFileSuccess),
    map(() => actions.loadInformationUnits())
  ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService,
    private store: Store<State>,
    private dialog: MatDialog
  ) {
  }

}
