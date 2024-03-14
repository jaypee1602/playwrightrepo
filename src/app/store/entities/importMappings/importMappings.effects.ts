import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { catchError, map, mergeMap, switchMap } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { RefObjectsApiService, GeneralApiService } from '@app/shared/services/api';
import { State } from '@app/shared/models';
import * as actions from './importMappings.actions';
import { ImportContainersActions } from '../importContainers';

@Injectable()
export class ImportMappingsEffects {
  loadImportMappingsByRefObjectId$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.ImportMappingsLoad),
      switchMap(({ refObjectId }) =>
        this.refObjectsApiService.getImportMappingsByRefObjectId(refObjectId).pipe(
          map((importMappings) => actions.ImportMappingsLoadSuccess({ importMappings })),
          catchError((error) => of(actions.ImportMappingsLoadFail({ error }))),
        ),
      ),
    ),
  );

  createImportMapping$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.CreateImportMapping),
      switchMap(({ importMapping }) =>
        this.refObjectsApiService.createImportMapping(importMapping).pipe(
          map((newImportMapping) => actions.CreateImportMappingSuccess({ importMapping: newImportMapping })),
          catchError((error) => of(actions.CreateImportMappingFail({ error }))),
        ),
      ),
    ),
  );

  deleteImportMapping$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.DeleteImportMapping),
      mergeMap(({ id, refObjectId }) =>
        this.refObjectsApiService.deleteImportMapping(id, refObjectId).pipe(
          map(() => actions.DeleteImportMappingSuccess({ id })),
          catchError((error) => of(actions.DeleteImportMappingFail({ error }))),
        ),
      ),
    ),
  );

  createImportMappingAndContainer$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.CreateImportMappingAndContainer),
      switchMap(({ refObjectId, importMapping, s3FileId, serviceDateStart, serviceDateEnd, name }) =>
        this.refObjectsApiService.createImportMapping(importMapping).pipe(
          map((newImportMapping) => {
            this.store.dispatch(actions.CreateImportMappingSuccess({ importMapping: newImportMapping }));
            return ImportContainersActions.CreateImportContainer({
              refObjectId,
              importMappingId: newImportMapping?.id,
              s3FileId,
              serviceDateStart,
              serviceDateEnd,
              name,
            });
          }),
          catchError((error) => of(actions.CreateImportMappingFail({ error }))),
        ),
      ),
    ),
  );

  constructor(
    private actions$: Actions,
    private apiService: GeneralApiService,
    private refObjectsApiService: RefObjectsApiService,
    private store: Store<State>,
  ) {}
}
