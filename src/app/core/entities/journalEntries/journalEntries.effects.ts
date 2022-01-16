import { LanguageService } from '@app/shared/services/language/language.service';
import { UtilsService } from '@app/core/services/utils.service';
import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { catchError, map, mergeMap, switchMap } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ApiService } from '@app/core/services/api.service';
import { JournalEntriesActions } from './journalEntries.actions';

@Injectable()
export class JournalEntriesEffects {
  createExportContainer$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JournalEntriesActions.CreateNewExportContainer),
      mergeMap(({ refObjectId, yearMonth }) =>
        this.apiService.createJournalEntryExportContainer(refObjectId, yearMonth).pipe(
          mergeMap((journalEntryContainer) => [
            JournalEntriesActions.CreateNewExportContainerSuccess({
              journalEntryContainer,
            }),
            JournalEntriesActions.JournalEntriesLoad({ refObjectId }),
          ]),
        ),
      ),
      catchError((error) => of(JournalEntriesActions.CreateNewExportContainerFail({ error }))),
    ),
  );

  getExportContainerCsv$ = createEffect(() =>
    this.actions$.pipe(
      ofType(
        JournalEntriesActions.CreateNewExportContainerSuccess,
        JournalEntriesActions.SaveExportContainerCsv,
      ),
      mergeMap(({ journalEntryContainer }) =>
        this.apiService
          .getJournalEntryExportCsvString(journalEntryContainer.refObjectId, journalEntryContainer.id)
          .pipe(
            map(({ body: csv, filename }) =>
              JournalEntriesActions.GetExportContainerCsvSuccess({
                csv,
                journalEntryContainer,
                filename,
              }),
            ),
            catchError((error) => of(JournalEntriesActions.GetExportContainerCsvFail({ error }))),
          ),
      ),
    ),
  );

  saveCsvAsFile$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JournalEntriesActions.GetExportContainerCsvSuccess),
      mergeMap(({ csv, journalEntryContainer, filename }) => {
        let name = filename;
        if (!filename) {
          const monthString = journalEntryContainer.dateExported.split('-')[1];
          const monthName = this.languageService.getMonthByNumber(parseInt(monthString, 10));
          name = `${monthName}_${journalEntryContainer.index}.csv`;
        }
        return this.utilsService.saveStringAsFile(csv, name).pipe(
          map((data) => JournalEntriesActions.SaveExportContainerCsvSuccess()),
          catchError((error) => of(JournalEntriesActions.SaveExportContainerCsvFail({ error }))),
        );
      }),
    ),
  );

  loadExportContainers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JournalEntriesActions.LoadExportContainers),
      mergeMap(({ refObjectId }) =>
        this.apiService.getJournalEntryExportContainers(refObjectId).pipe(
          map((journalEntryContainers) =>
            JournalEntriesActions.LoadExportContainersSuccess({
              journalEntryContainers,
            }),
          ),
          catchError((error) => of(JournalEntriesActions.LoadExportContainersFail({ error }))),
        ),
      ),
    ),
  );

  loadJournalEntries$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JournalEntriesActions.JournalEntriesLoad),
      mergeMap(({ infoUnitId, refObjectId, page, size }) => {
        const getHandler = () => {
          if (infoUnitId) {
            return this.apiService.getAllJournalEntriesByInfoUnitId(infoUnitId);
          }
          if (refObjectId) {
            return this.apiService.getJournalEntriesByRefObjectId(refObjectId, page, size);
          }
          return this.apiService.getAllJournalEntries();
        };
        return getHandler().pipe(
          map(({ journalEntries, pageable }) =>
            JournalEntriesActions.JournalEntriesLoadSuccess({
              journalEntries,
              pageable,
              infoUnitId,
              refObjectId,
            }),
          ),
          catchError((error) => of(JournalEntriesActions.JournalEntriesLoadFail({ error }))),
        );
      }),
    ),
  );

  createJournalEntries$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JournalEntriesActions.CreateNewJournalEntries),
      mergeMap(({ journalEntries, infoUnitId, refObjectId, resolve }) => {
        if (!(infoUnitId >= 0 || refObjectId >= 0)) {
          throw new TypeError('Either infoUnitId or refObjectId should be provided to create Journal Entry');
        }
        return (
          infoUnitId > -1
            ? this.apiService.createJournalEntries(infoUnitId, journalEntries)
            : this.apiService.createJournalEntriesByRefObjectId(refObjectId, journalEntries)
        ).pipe(
          map((result) => {
            if (resolve) {
              resolve(true);
            }
            return JournalEntriesActions.CreateNewJournalEntriesSuccess({
              journalEntries: result,
              infoUnitId,
              refObjectId,
            });
          }),
          catchError((error) => {
            if (resolve) {
              resolve(false);
            }
            return of(JournalEntriesActions.CreateNewJournalEntriesFail({ error }));
          }),
        );
      }),
    ),
  );

  updateJournalEntry$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JournalEntriesActions.UpdateJournalEntry),
      switchMap(({ journalEntry, resolve }) =>
        this.apiService.updateJournalEntry(journalEntry).pipe(
          map((updatedJournalEntry) => {
            if (resolve) {
              resolve(true);
            }
            return JournalEntriesActions.UpdateJournalEntrySuccess({
              journalEntry: updatedJournalEntry,
            });
          }),
          catchError((error) => {
            if (resolve) {
              resolve(false);
            }
            return of(JournalEntriesActions.UpdateJournalEntryFail({ error }));
          }),
        ),
      ),
    ),
  );

  updateJournalEntries$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JournalEntriesActions.UpdateJournalEntries),
      switchMap(({ journalEntries }) =>
        this.apiService.updateJournalEntries(journalEntries).pipe(
          map((updatedJournalEntries) =>
            JournalEntriesActions.UpdateJournalEntriesSuccess({
              journalEntries: updatedJournalEntries,
            }),
          ),
          catchError((error) => of(JournalEntriesActions.UpdateJournalEntriesFail({ error }))),
        ),
      ),
    ),
  );

  deleteJournalEntries$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JournalEntriesActions.DeleteJournalEntries),
      switchMap(({ entryIds, resolve, notify }) =>
        this.apiService.deleteJournalEntries(entryIds).pipe(
          map(() => {
            if (resolve) {
              resolve(true);
            }
            return JournalEntriesActions.DeleteJournalEntriesSuccess({
              entryIds,
              successMessage: notify ? 'views.notifications.journalEntryDeleteSuccess' : undefined,
            });
          }),
          catchError((error) => {
            if (resolve) {
              resolve(false);
            }
            return of(
              JournalEntriesActions.DeleteJournalEntriesFail({
                error: error?.error ? error.error.message : error,
                errorMessage: notify ? 'views.notifications.journalEntryDeleteFail' : undefined,
              }),
            );
          }),
        ),
      ),
    ),
  );

  getJournalEntryById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JournalEntriesActions.GetJournalEntryById),
      mergeMap(({ id }) =>
        this.apiService.getJournalEntryById(id).pipe(
          map((journalEntry) => JournalEntriesActions.GetJournalEntryByIdSuccess({ journalEntry })),
          catchError((error) => of(JournalEntriesActions.GetJournalEntryByIdFail({ error }))),
        ),
      ),
    ),
  );

  constructor(
    private actions$: Actions,
    private apiService: ApiService,
    private utilsService: UtilsService,
    private languageService: LanguageService,
  ) {}
}
