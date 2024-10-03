import { LanguageService } from '@app/shared/services/local';
import { UtilsService } from '@app/shared/services/local/utils.service';
import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';
import { catchError, map, mergeMap, switchMap, take } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { RefObjectsApiService, JournalEntriesApiService } from '@app/shared/services/api';
import { JournalEntryFacadeService } from '@app/shared/services/facade';
import { PaymentInstanceStatusString } from '@app/shared/models';
import { JournalEntriesActions } from './journalEntries.actions';
import * as paymentInstanceAction from '../paymentInstance/paymentInstance.actions';

@Injectable()
export class JournalEntriesEffects {
  createExportContainer$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JournalEntriesActions.CreateNewExportContainer),
      mergeMap(({ refObjectId, yearMonth, includeDocuments }) =>
        this.refObjectsApiService.createJournalEntryExportContainer(refObjectId, yearMonth).pipe(
          mergeMap((journalEntryContainer) => [
            JournalEntriesActions.CreateNewExportContainerSuccess({
              journalEntryContainer,
              includeDocuments,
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
      mergeMap(({ journalEntryContainer, includeDocuments }) =>
        this.refObjectsApiService
          .getJournalEntryExportCsvZipString(
            journalEntryContainer.refObjectId,
            journalEntryContainer.id,
            includeDocuments,
          )
          .pipe(
            map(({ body: csv, filename, blob }) =>
              JournalEntriesActions.GetExportContainerCsvSuccess({
                csv,
                journalEntryContainer,
                filename,
                blob,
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
      mergeMap(({ csv, journalEntryContainer, filename, blob }) => {
        let name = filename;
        if (!filename) {
          const monthString = journalEntryContainer.dateExported.split('-')[1];
          const monthName = this.languageService.getMonthByNumber(parseInt(monthString, 10));
          if (blob) {
            name = `${monthName}_${journalEntryContainer.index}.zip`;
          } else {
            name = `${monthName}_${journalEntryContainer.index}.csv`;
          }
        }
        const obs = blob
          ? this.utilsService.saveZipFile(blob, name)
          : this.utilsService.saveStringAsFile(csv, name);
        return obs.pipe(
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
        this.refObjectsApiService.getJournalEntryExportContainers(refObjectId).pipe(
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
      mergeMap(({ infoUnitId, refObjectId, page, size, date, dateType, clearGroup, statuses, approved }) => {
        const getHandler = () => {
          if (infoUnitId) {
            return this.journalEntriesApiService.getAllJournalEntriesByInfoUnitId(infoUnitId);
          }
          if (refObjectId) {
            return this.journalEntriesApiService.getJournalEntriesByRefObjectId(
              refObjectId,
              page,
              size,
              date,
              dateType,
              statuses,
              null,
              approved,
            );
          }
          return this.journalEntriesApiService.getAllJournalEntries();
        };
        return getHandler().pipe(
          map(({ journalEntries, pageable }) => {
            if (clearGroup) {
              this.journalEntryFacadeService.removeJournalEntriesByGroupDate(date);
              this.journalEntryFacadeService
                .getJournalEntriesByDate(date, dateType)
                .pipe(take(1))
                .subscribe((journalEntriesByDate) => {
                  this.journalEntryFacadeService.deleteJournalEntriesSuccess(
                    journalEntriesByDate.map((journalEntry) => journalEntry.id),
                  );
                });
            }
            return JournalEntriesActions.JournalEntriesLoadSuccess({
              journalEntries,
              pageable,
              date,
            });
          }),
          catchError((error) => of(JournalEntriesActions.JournalEntriesLoadFail({ error }))),
        );
      }),
    ),
  );

  JournalEntriesLoadPaginated$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JournalEntriesActions.JournalEntriesLoadPaginated),
      mergeMap(
        ({ infoUnitId, refObjectId, page, size, date, dateType, clearGroup, statuses, sourceType }) => {
          return this.journalEntriesApiService
            .getJournalEntriesByRefObjectId(refObjectId, page, size, date, dateType, statuses, sourceType)
            .pipe(
              map(({ journalEntries, pageable }) => {
                return JournalEntriesActions.JournalEntriesLoadPaginatedSuccess({
                  journalEntries,
                  pageable,
                  date,
                });
              }),
              catchError((error) => of(JournalEntriesActions.JournalEntriesLoadPaginatedFail({ error }))),
            );
        },
      ),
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
            ? this.journalEntriesApiService.createJournalEntries(infoUnitId, journalEntries)
            : this.journalEntriesApiService.createJournalEntriesByRefObjectId(refObjectId, journalEntries)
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
        this.journalEntriesApiService.updateJournalEntry(journalEntry).pipe(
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
      switchMap(({ journalEntries, dontFetchPaymentInstances }) =>
        this.journalEntriesApiService.updateJournalEntries(journalEntries).pipe(
          map((updatedJournalEntries) =>
            JournalEntriesActions.UpdateJournalEntriesSuccess({
              journalEntries: updatedJournalEntries,
              successMessage: this.translate.instant('views.notifications.journalEntryUpdateSuccess'),
              dontFetchPaymentInstances,
            }),
          ),
          catchError((error) => of(JournalEntriesActions.UpdateJournalEntriesFail({ error }))),
        ),
      ),
    ),
  );

  onUpdateJournalEntriesSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JournalEntriesActions.UpdateJournalEntriesSuccess),
      mergeMap(({ journalEntries, dontFetchPaymentInstances }) => {
        if (!dontFetchPaymentInstances) {
          const action = paymentInstanceAction.PaymentInstancesLoadByInfoUnitId({
            informationUnitId: journalEntries[0]?.informationUnitId,
            status: [
              PaymentInstanceStatusString.PAYMENT_APPROVED,
              PaymentInstanceStatusString.IN_PAYMENT,
              PaymentInstanceStatusString.PAYMENT_FAILED,
              PaymentInstanceStatusString.PAID,
              PaymentInstanceStatusString.PARTIALLY_MATCHED,
              PaymentInstanceStatusString.MATCHED,
            ],
          });
          return of(action);
        }
        return of();
      }),
    ),
  );

  deleteJournalEntries$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JournalEntriesActions.DeleteJournalEntries),
      switchMap(({ entryIds, resolve, notify }) =>
        this.journalEntriesApiService.deleteJournalEntries(entryIds).pipe(
          map(() => {
            if (resolve) {
              resolve(true);
            }
            return JournalEntriesActions.DeleteJournalEntriesSuccess({
              entryIds,
              successMessage: notify
                ? this.translate.instant('views.notifications.journalEntryDeleteSuccess')
                : undefined,
            });
          }),
          catchError((error) => {
            if (resolve) {
              resolve(false);
            }
            return of(
              JournalEntriesActions.DeleteJournalEntriesFail({
                error: error?.error ? error.error.message : error,
                errorMessage: notify
                  ? this.translate.instant('views.notifications.journalEntryDeleteFail')
                  : undefined,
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
        this.journalEntriesApiService.getJournalEntryById(id).pipe(
          map((journalEntry) => JournalEntriesActions.GetJournalEntryByIdSuccess({ journalEntry })),
          catchError((error) => of(JournalEntriesActions.GetJournalEntryByIdFail({ error }))),
        ),
      ),
    ),
  );

  constructor(
    private actions$: Actions,
    private journalEntriesApiService: JournalEntriesApiService,
    private journalEntryFacadeService: JournalEntryFacadeService,
    private refObjectsApiService: RefObjectsApiService,
    private utilsService: UtilsService,
    private languageService: LanguageService,
    private translate: TranslateService,
  ) {}
}
