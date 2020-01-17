import {Store, select} from '@ngrx/store';
import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {map, withLatestFrom, switchMap, concatMap, catchError, flatMap, filter, take} from 'rxjs/operators';
import {ApiService} from '@app/core/services';
import {EntityActions} from '@app/core/entities';
import * as FileUploadActions from '@app/core/store/file-upload/file-upload.actions';
import * as actions from './unifiedProcessView.actions';
import {getSelectedInformationUnitId, getInformationUnitsIds, getCopyDetailsForm} from './unifiedProcessView.selectors';
import {State} from '@app/core/store';
import {of} from 'rxjs';

const min = 0;
const max = 600;

@Injectable()
export class UnifiedProcessViewEffects {

  loadInformationUnits$ = createEffect(() => this.actions$.pipe(
    ofType(actions.loadInformationUnits),
    flatMap(() => this.apiService.getInformationUnitsForStatusRange(min, max)),
    concatMap(infoUnits => [
      // TODO: remove map when matching API will work correct
      EntityActions.InfoUnitsActions.InfoUnitsLoad({infoUnits: infoUnits.map((item, i, arr) => {
          arr[0].txInfoUnitMatchings = [{
            transactionIds: [1319, 1321]
          }];
          return item;
        })
      }),
      actions.loadInformationUnitsSuccess({infoUnitsIds: infoUnits && infoUnits.map(item => item.id)})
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

  clearCopyFormWhenSelectNextInfoUnit$ = createEffect(() => this.actions$.pipe(
    ofType(actions.selectNextInformationUnit),
    switchMap(() => this.store.select(getCopyDetailsForm).pipe(
      take(1),
      filter(form => !!form),
      map(() => actions.clearCopyDetailsForm())
    ))
  ));

  deleteInformationUnitSuccess$ = createEffect(() => this.actions$.pipe(
    ofType(EntityActions.InfoUnitsActions.InfoUnitDelete), // TODO check if selected infoUnit is deleted
    map(() => actions.selectNextInformationUnit({order: 1}))
  ));

  deleteInformationUnitSuccess2$ = createEffect(() => this.actions$.pipe(
    ofType(EntityActions.InfoUnitsActions.InfoUnitDelete),
    map(({id}) => actions.deleteInformationUnitSuccess({id}))
  ));

  uploadFileSuccess$ = createEffect(() => this.actions$.pipe(
    ofType(FileUploadActions.uploadFilesSuccess),
    map(() => actions.loadInformationUnits())
  ));

  loadJournalEntries$ = createEffect(() => this.actions$.pipe(
    ofType(actions.loadJournalEntries),
    switchMap(({infoUnitId}) => this.apiService.getAllJournalEntriesByInfoUnitId(infoUnitId).pipe(
      map(journalEntries => actions.loadJournalEntriesSuccess({journalEntries})),
      catchError(error => of(actions.loadJournalEntriesFail({error})))
    ))
  ));

  deleteJournalEntry$ = createEffect(() => this.actions$.pipe(
    ofType(actions.deleteJournalEntry),
    map(({infoUnitId}) => actions.loadJournalEntries({infoUnitId}))
  ));

  getAccountsByRefObject$ = createEffect(() => this.actions$.pipe(
    ofType(actions.loadAccounts),
    switchMap(({refObjectId}) => this.apiService.getAccountsByRefObjectId(refObjectId, {size: 2000}).pipe(
      map(({accounts}) => actions.loadAccountsSuccess({accounts})),
      catchError(error => of(actions.loadAccountsFail({error})))
    ))
  ));


  constructor(
    private actions$: Actions,
    private apiService: ApiService,
    private store: Store<State>
  ) {
  }

}
