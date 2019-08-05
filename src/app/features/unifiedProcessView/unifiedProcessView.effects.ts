import {Store} from '@ngrx/store';
import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {map, tap, withLatestFrom, flatMap, filter, switchMap, concatMap} from 'rxjs/operators';
import {MatDialog} from '@angular/material';
import {ApiService} from '@app/core/services';
import {EntityActions} from '@app/core/entities';
import * as FileUploadActions from '@app/core/store/file-upload/file-upload.actions';
import * as actions from './unifiedProcessView.actions';
import {getSelectedInformationUnitId, getInformationUnitsIds} from './unifiedProcessView.selectors';
import {ConfirmDialogComponent} from '@app/components/confirm-dialog/confirm-dialog.component';
import {State} from '@app/core/store';

const min = 0;
const max = 600;

@Injectable()
export class UnifiedProcessViewEffects {

  loadInformationUnits$ = createEffect(() => this.actions$.pipe(
    ofType(actions.loadInformationUnits),
    switchMap(() => this.apiService.getInformationUnitsForStatusRange(min, max)),
    concatMap( infoUnits => [
      EntityActions.InfoUnitsActions.InfoUnitsLoadSuccess({infoUnits}),
      actions.loadInformationUnitsSuccess({infoUnitsIds: infoUnits.map(item => item.id)})
    ])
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
    map( ({infoUnit}) => infoUnit),
    flatMap(infoUnit => this.showDialog(ConfirmDialogComponent, infoUnit)),
    map( ({ id }) => EntityActions.InfoUnitsActions.InfoUnitDelete({ id }))
  ));

  deleteInformationUnitSuccess2$ = createEffect(() => this.actions$.pipe(
    ofType(EntityActions.InfoUnitsActions.InfoUnitsDeleteSuccess),
    map( () => actions.selectNextInformationUnit({order: 1}))
  ));

  deleteInformationUnitSuccess$ = createEffect(() => this.actions$.pipe(
    ofType(EntityActions.InfoUnitsActions.InfoUnitsDeleteSuccess),
    map( ({ id }) => actions.deleteInformationUnitSuccess({ id }))
  ));

  uploadFileSuccess$ = createEffect(() => this.actions$.pipe(
    ofType(FileUploadActions.uploadFilesSuccess),
    map(() => actions.loadInformationUnits())
  ));

  // forwardInfoUnitOpenDialog$ = createEffect(() => this.actions$.pipe(
  //   ofType(actions.forwardInfoUnit),
  //   map( action => action.infoUnit),
  //   flatMap(infoUnit => this.showDialog(ForwardDialogComponent, infoUnit)),
  //   map(infoUnit => EntityActions.InfoUnitsActions.InfoUnitUpdate({infoUnit}))
  // ));

  // commentInfoUnitOpenDialog$ = createEffect(() => this.actions$.pipe(
  //   ofType(actions.commentInfoUnit),
  //   map( action => action.infoUnit),
  //   flatMap(infoUnit => this.showDialog(CommentDialogComponent, infoUnit)),
  //   map(infoUnit => EntityActions.InfoUnitsActions.InfoUnitUpdate({infoUnit}))
  // ));

  saveInfoUnit$ = createEffect(() => this.actions$.pipe(
    ofType(actions.saveInfoUnit),
    map( ({ infoUnit}) => infoUnit),
    switchMap( infoUnit => {
      const { partner } = infoUnit;
      this.store.dispatch(EntityActions.PartnersActions.UpsertPartner({ partner }));
      return this.actions$.pipe(
        ofType(EntityActions.PartnersActions.UpsertPartnerSuccess),
        map(() => infoUnit));
    }),
    map( infoUnit => EntityActions.InfoUnitsActions.InfoUnitUpdate( {infoUnit} ))
  ));

  showDialog = (component, infoUnit) => {
    const dialogRef = this.dialog.open(component, {
      maxWidth: '450px',
      panelClass: 'dialog-centered'
    });
    return dialogRef.afterClosed().pipe(
      filter(result => !!result),
      map( result => ( { id: infoUnit.id, ...result}))
    );
  }


  constructor(
    private actions$: Actions,
    private apiService: ApiService,
    private store: Store<State>,
    private dialog: MatDialog
  ) {
  }

}
