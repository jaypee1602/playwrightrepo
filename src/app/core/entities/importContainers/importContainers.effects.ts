import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { catchError, map, mergeMap, switchMap } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ApiService } from '@app/core/services/api.service';
import * as actions from './importContainers.actions';

@Injectable()
export class ImportContainersEffects {
  loadImportData$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.ImportDataLoad),
      switchMap(({ file }) =>
        this.apiService.prepareImportContainers(file).pipe(
          map((importData) => actions.ImportDataLoadSuccess({ importData })),
          catchError((error) => of(actions.ImportDataLoadFail({ error }))),
        ),
      ),
    ),
  );

  loadImportContainers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.ImportContainersLoad),
      switchMap(({ refObjectId }) =>
        this.apiService.getImportContainers(refObjectId).pipe(
          map((importContainers) => actions.ImportContainersLoadSuccess({ importContainers })),
          catchError((error) => of(actions.ImportContainersLoadFail({ error }))),
        ),
      ),
    ),
  );

  createImportContainer$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.CreateImportContainer),
      switchMap(({ refObjectId, importMappingId, s3FileId }) =>
        this.apiService.createImportContainer(refObjectId, importMappingId, s3FileId).pipe(
          map((importContainer) => actions.CreateImportContainerSuccess({ importContainer })),
          catchError((error) => of(actions.CreateImportContainerFail({ error }))),
        ),
      ),
    ),
  );

  deleteImportContainer$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.DeleteImportContainer),
      mergeMap(({ id, refObjectId }) =>
        this.apiService.deleteImportContainer(id, refObjectId).pipe(
          map(() => actions.DeleteImportContainerSuccess({ id })),
          catchError((error) => of(actions.DeleteImportContainerFail({ error }))),
        ),
      ),
    ),
  );

  constructor(private actions$: Actions, private apiService: ApiService) {}
}
