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
import {ForwardDialogComponent} from '@app/components/forward-dialog/forward-dialog.component';

const min = 0;
const max = 600;

@Injectable()
export class UnifiedProcessViewEffects {

  loadInformationUnits$ = createEffect(() => this.actions$.pipe(
    ofType(actions.loadInformationUnits),
    switchMap(() => this.apiService.getInformationUnitsForStatusRange(min, max)),
    tap(infoUnits => this.store.dispatch(EntityActions.InfoUnitsActions.InfoUnitsLoadSuccess({infoUnits}))),
    map((informationUnits) => informationUnits.map(item => item.id)),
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
    map( ({infoUnit}) => infoUnit.id),
    flatMap(id => {
      const dialogRef = this.dialog.open(ConfirmDialogComponent, {
        maxWidth: '330px',
        autoFocus: false,
        panelClass: 'dialog-centered'
      });
      return dialogRef.afterClosed().pipe(
        filter(result => result),
        map( () => id )
      );
    }),
    map(id => {
      return EntityActions.InfoUnitsActions.InfoUnitDelete({ id });
    })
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
      map(() => actions.uploadFileSuccess({successMessage: 'File uploaded successfully'})),
      catchError(error => of(actions.uploadFileFail({error: error.message})))
    ))
  ));

  uploadFileSuccess$ = createEffect(() => this.actions$.pipe(
    ofType(actions.uploadFileSuccess),
    map(() => actions.loadInformationUnits())
  ));

  forwardInfoUnitOpenDialog$ = createEffect(() => this.actions$.pipe(
    ofType(actions.forwardInfoUnit),
    map( action => action.infoUnit),
    flatMap((infoUnit) => {
      const dialogRef = this.dialog.open(ForwardDialogComponent, {
        maxWidth: '450px',
        panelClass: 'dialog-centered'
      });
      return dialogRef.afterClosed().pipe(
        filter(result => !!result),
        map( result => ( { id: infoUnit.id, ...result}))
      );
    }),
    map(infoUnit => EntityActions.InfoUnitsActions.InfoUnitUpdate({infoUnit}))
  ));

  saveInfoUnit$ = createEffect(() => this.actions$.pipe(
    ofType(actions.saveInfoUnit),
    map( action => action.infoUnit),
    map(infoUnit => EntityActions.InfoUnitsActions.InfoUnitUpdate({infoUnit}))
  ));


  constructor(
    private actions$: Actions,
    private apiService: ApiService,
    private store: Store<State>,
    private dialog: MatDialog
  ) {
  }

}
