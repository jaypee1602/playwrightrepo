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
        this.apiService
          .createJournalEntryExportContainer(refObjectId, yearMonth)
          .pipe(
            map((journalEntryContainer) =>
              JournalEntriesActions.CreateNewExportContainerSuccess({
                journalEntryContainer,
              }),
            ),
            catchError((error) =>
              of(JournalEntriesActions.CreateNewExportContainerFail({ error })),
            ),
          ),
      ),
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
          .getJournalEntryExportCsvString(
            journalEntryContainer.refObjectId,
            journalEntryContainer.id,
          )
          .pipe(
            map(({ body: csv, filename }) =>
              JournalEntriesActions.GetExportContainerCsvSuccess({
                csv,
                journalEntryContainer,
                filename,
              }),
            ),
            catchError((error) =>
              of(JournalEntriesActions.GetExportContainerCsvFail({ error })),
            ),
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
          const monthName = this.languageService.getMonthByNumber(
            parseInt(monthString, 10),
          );
          name = `${monthName}_${journalEntryContainer.index}.csv`;
        }
        return this.utilsService.saveStringAsFile(csv, name).pipe(
          map((data) => JournalEntriesActions.SaveExportContainerCsvSuccess()),
          catchError((error) =>
            of(JournalEntriesActions.SaveExportContainerCsvFail({ error })),
          ),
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
          catchError((error) =>
            of(JournalEntriesActions.LoadExportContainersFail({ error })),
          ),
        ),
      ),
    ),
  );

  loadJournalEntries$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JournalEntriesActions.JournalEntriesLoad),
      mergeMap(() =>
        this.apiService.getAllJournalEntries().pipe(
          map((journalEntries) =>
            JournalEntriesActions.JournalEntriesLoadSuccess({ journalEntries }),
          ),
          catchError((error) =>
            of(JournalEntriesActions.JournalEntriesLoadFail({ error })),
          ),
        ),
      ),
    ),
  );

  updateJournalEntry$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JournalEntriesActions.UpdateJournalEntry),
      switchMap(({ journalEntry }) =>
        this.apiService.updateJournalEntry(journalEntry).pipe(
          map((updatedJournalEntry) =>
            JournalEntriesActions.UpdateJournalEntrySuccess({
              journalEntry: updatedJournalEntry,
            }),
          ),
          catchError((error) =>
            of(JournalEntriesActions.UpdateJournalEntryFail({ error })),
          ),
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
          catchError((error) =>
            of(JournalEntriesActions.UpdateJournalEntriesFail({ error })),
          ),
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
