import { Component, OnInit } from '@angular/core';
import {
  EntityActions,
  getCostCenters1byRefObjectId,
  getCostCenters2byRefObjectId,
  getInfoUnitById,
  getInfoUnitsAll,
  getInfoUnitsIsLoading,
  getJournalEntriesAll,
  getJournalEntriesIsLoading,
} from '@app/core/entities';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { combineLatest, Observable } from 'rxjs';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import {
  DateAdapter,
  MAT_DATE_FORMATS,
  MAT_DATE_LOCALE,
} from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { ActivatedRoute } from '@angular/router';
import { DocumentDialogComponent } from '@app/components/document-dialog/document-dialog.component';
import { EditJournalEntryDialogComponent } from '@app/features/accounting/edit-journal-entry-dialog/edit-journal-entry-dialog.component';
import * as actions from '@app/features/accounting/accounting.actions';
import { InfoUnitService, NotificationService } from '@app/core/services';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import {
  JournalEntry,
  JournalEntryStatus,
  DateTypes,
  InformationUnit,
  JournalEntrySourceType,
  InfoUnitStatus,
} from '@app/core/models';
import { DATE_FORMATS_NO_DAYS, FilterNames } from '@app/constants';

@UntilDestroy()
@Component({
  selector: 'do-bookings-review',
  templateUrl: './bookings-review.component.html',
  styleUrls: ['./bookings-review.component.scss'],
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS_NO_DAYS },
  ],
})
export class BookingsReviewComponent implements OnInit {
  journalEntries: JournalEntry[] = [];

  infoUnits: InformationUnit[] = [];

  groupedJournalEntries: {
    date: string;
    journalEntries: JournalEntry[];
    type: DateTypes;
  }[] = [];

  isLoadingInfoUnits$: Observable<boolean>;

  isLoadingJournalEntries$: Observable<boolean>;

  filterValues = {
    [FilterNames.refObjectId]: '',
    [FilterNames.fromDate]: null,
    [FilterNames.toDate]: null,
  };

  paramDate = {
    [FilterNames.fromDate]: null,
    [FilterNames.toDate]: null,
  };

  constructor(
    private store: Store<State>,
    private dialog: MatDialog,
    private confirmDialogService: ConfirmDialogService,
    private notificationService: NotificationService,
    private route: ActivatedRoute,
    private infoUnitService: InfoUnitService,
  ) {
    this.isLoadingInfoUnits$ = store.select(getJournalEntriesIsLoading);
    this.isLoadingJournalEntries$ = store.select(getInfoUnitsIsLoading);

    combineLatest([
      this.store.select(getInfoUnitsAll),
      this.store.select(getJournalEntriesAll),
    ])
      .pipe(untilDestroyed(this))
      .subscribe(([infoUnits, journalEntries]) => {
        if (
          (infoUnits && !infoUnits.length) ||
          (journalEntries && !journalEntries.length)
        ) {
          return;
        }
        this.infoUnits = [...infoUnits];
        this.journalEntries = [...journalEntries].filter((journalEntry) => {
          const infoUnit = this.infoUnits.find(
            (item) => item.id === journalEntry.informationUnitId,
          );
          return (
            journalEntry.sourceType !== JournalEntrySourceType.UPV ||
            (journalEntry.sourceType === JournalEntrySourceType.UPV &&
              infoUnit &&
              infoUnit.status >= InfoUnitStatus.PAYMENT_APPROVED)
          );
        });
        this.groupJournalEntries(this.journalEntries, DateTypes.serviceDateEnd);
      });

    this.setParamDate();
  }

  ngOnInit() {
    this.store.dispatch(
      EntityActions.JournalEntriesActions.JournalEntriesLoad(),
    );
    this.store.dispatch(EntityActions.InfoUnitsActions.loadInfoUnits());
  }

  groupJournalEntries(journalEntries: JournalEntry[], type: DateTypes) {
    // object with dates as keys
    const groups = journalEntries.reduce((result, currentValue) => {
      let date;
      // if serviceDateEnd null use serviceDateStart
      if (type === DateTypes.serviceDateEnd) {
        date =
          (currentValue[type] && currentValue[type].slice(0, -3)) ||
          currentValue.serviceDateStart.slice(0, -3);
      } else if (type === DateTypes.preliminaryVatReturnDate) {
        date = currentValue[type] && currentValue[type];
      } else {
        date = currentValue[type] && currentValue[type].slice(0, -3);
      }

      if (!result[date]) {
        result[date] = [];
      }
      result[date].push(currentValue);
      return result;
    }, {});

    // add array format
    this.groupedJournalEntries = Object.keys(groups).map((date) => ({
      date,
      journalEntries: groups[date],
      type,
    }));
    this.groupedJournalEntries.sort((a, b) => {
      const x = a.date.split('-');
      const y = b.date.split('-');
      const xDate = new Date(+x[0], +x[1], 1) as any;
      const yDate = new Date(+y[0], +y[1], 1) as any;
      return xDate - yDate;
    });
  }

  selectDateType(dateType) {
    this.groupJournalEntries(this.journalEntries, dateType);
  }

  onFilter(filterValue) {
    const { refObjectId } = this.filterValues;
    this.filterValues = { ...filterValue, refObjectId };
  }

  setParamDate() {
    this.route.queryParams.pipe(untilDestroyed(this)).subscribe((params) => {
      if (params.date) {
        const [year, month] = params.date.split('-');
        const startDate = month ? params.date : new Date(+year, 0);
        const endDate = new Date(+year, +month || 12, 0);
        this.paramDate = {
          fromDate: new Date(startDate),
          toDate: new Date(endDate),
        };
        this.filterValues = { ...this.filterValues, ...this.paramDate };
      }
    });
  }

  onSelectForPreview(journalEntry: JournalEntry) {
    const { informationUnitId } = journalEntry;
    this.store
      .select(getInfoUnitById, informationUnitId)
      .pipe(untilDestroyed(this))
      .subscribe((infoUnit) => {
        const previewFileUrl = this.infoUnitService.getFileDataStreamUrl(
          infoUnit.fileData.id,
        );
        this.dialog.open(DocumentDialogComponent, {
          width: '900px',
          height: '90vh',
          panelClass: [
            'dialog-centered',
            'dialog-no-padding',
            'dialog-visible',
          ],
          data: previewFileUrl,
        });
      });
  }

  onSelectForUpdate(journalEntry: JournalEntry) {
    const { id, status } = journalEntry;
    const updatedStatus =
      status === JournalEntryStatus.CREATED
        ? JournalEntryStatus.REVIEWED
        : JournalEntryStatus.CREATED;
    this.store.dispatch(
      EntityActions.JournalEntriesActions.UpdateJournalEntry({
        journalEntry: { id, status: updatedStatus },
      }),
    );
  }

  onSelectRefObjectFilter(refObject) {
    this.filterValues = {
      ...this.filterValues,
      refObjectId: refObject ? refObject.id : '',
    };
  }

  onReview(journalEntries) {
    const mappedJournalEntries = this.mapForReview([...journalEntries]);
    this.store.dispatch(
      EntityActions.JournalEntriesActions.UpdateJournalEntries({
        journalEntries: mappedJournalEntries,
      }),
    );
  }

  mapForReview(journalEntries) {
    // filtered by id because we have objects for grouping (GroupBy interface)
    const createdJournalEntries = journalEntries.filter(
      (item) => item.id && item.status === JournalEntryStatus.CREATED,
    );
    return createdJournalEntries.map((item) => ({
      id: item.id,
      status: JournalEntryStatus.REVIEWED,
    }));
  }

  deleteJournalEntry(entryId) {
    this.confirmDialogService
      .afterConfirm('views.dialogues.deleteJournalEntry', () =>
        new Promise((resolve) =>
          this.store.dispatch(actions.deleteJournalEntry({ entryId, resolve })),
        ).then((success) => {
          if (success) {
            this.notificationService.open(
              'views.notifications.journalEntryDeleteSuccess',
            );
          } else {
            this.notificationService.open(
              'views.notifications.journalEntryDeleteFail',
              'Fail',
              'snackbar-fail',
            );
          }
        }),
      )
      .pipe(untilDestroyed(this))
      .subscribe(() => null);
  }

  editJournalEntry(journalEntry) {
    const { refObjectId } = journalEntry;
    this.getCostCenters(refObjectId);
    const dialogRef = this.dialog.open(EditJournalEntryDialogComponent, {
      width: '640px',
      panelClass: 'dialog-centered',
      data: {
        refObjectId,
        costCenters1$: this.store.select(
          getCostCenters1byRefObjectId,
          refObjectId,
        ),
        costCenters2$: this.store.select(
          getCostCenters2byRefObjectId,
          refObjectId,
        ),
        journalEntry,
      },
    });

    dialogRef.componentInstance.onUpdateJournalEntry
      .pipe(untilDestroyed(this))
      .subscribe((updatedEntry) => {
        this.store.dispatch(
          actions.updateManualBooking({
            journalEntry: updatedEntry,
            refObjectId: updatedEntry.refObjectId,
          }),
        );
      });
  }

  getCostCenters(refObjectId) {
    this.store.dispatch(
      EntityActions.CostCentersActions.CostCentersLoad({ refObjectId }),
    );
  }
}
