import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { catchError, map, mergeMap, switchMap } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { UtilsService } from '@app/shared/services/local/utils.service';
import { RefObjectsApiService, GeneralApiService } from '@app/shared/services/api';
import * as actions from './importContainers.actions';

@Injectable()
export class ImportContainersEffects {
  loadImportData$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.ImportDataLoad),
      switchMap(({ refObjectId, file }) =>
        this.refObjectsApiService.prepareImportContainers(refObjectId, file).pipe(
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
        this.refObjectsApiService.getImportContainers(refObjectId).pipe(
          map((importContainers) => actions.ImportContainersLoadSuccess({ importContainers })),
          catchError((error) => of(actions.ImportContainersLoadFail({ error }))),
        ),
      ),
    ),
  );

  createImportContainer$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.CreateImportContainer),
      switchMap(({ refObjectId, importMappingId, s3FileId, serviceDateStart, serviceDateEnd, name }) =>
        this.refObjectsApiService
          .createImportContainer(
            refObjectId,
            importMappingId,
            s3FileId,
            serviceDateStart,
            serviceDateEnd,
            name,
          )
          .pipe(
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
        this.refObjectsApiService.deleteImportContainer(id, refObjectId).pipe(
          map(() => actions.DeleteImportContainerSuccess({ id })),
          catchError((error) => of(actions.DeleteImportContainerFail({ error }))),
        ),
      ),
    ),
  );

  getImportContainerCsv$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.GetImportContainerCsv),
      mergeMap(({ refObjectId, id }) =>
        this.refObjectsApiService.getJournalEntryImportCsvString(refObjectId, id).pipe(
          map(({ body: csv, filename }) => actions.GetImportContainerCsvSuccess({ csv, filename })),
          catchError((error) => of(actions.GetImportContainerCsvFail({ error }))),
        ),
      ),
    ),
  );

  saveImportContainerCsvAsFile$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.GetImportContainerCsvSuccess),
      mergeMap(({ csv, filename }) => {
        return this.utilsService.saveStringAsFile(csv, filename).pipe(
          map(() => actions.SaveImportContainerCsvSuccess()),
          catchError((error) => of(actions.SaveImportContainerCsvFail({ error }))),
        );
      }),
    ),
  );

  constructor(
    private actions$: Actions,
    private apiService: GeneralApiService,
    private refObjectsApiService: RefObjectsApiService,
    private utilsService: UtilsService,
  ) {}
}
