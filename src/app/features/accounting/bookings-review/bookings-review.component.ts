import {Component, OnDestroy, OnInit} from '@angular/core';
import {
  EntityActions,
  getBookingAccounts,
  getCostCenters1byRefObjectId,
  getCostCenters2byRefObjectId,
  getJournalEntriesAll,
  getJournalEntriesIsLoading,
  getRefObjectsAccountsLoading,
  getRefObjectsAll, getTaxAccounts
} from '@app/core/entities';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable, Subscription} from 'rxjs';
import {FilterNames, JournalEntry, JournalEntryStatus, RefObject, DateTypes} from '@app/core/models';
import {DocumentDialogComponent} from '@app/components/document-dialog/document-dialog.component';
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE, MatDatepicker, MatDialog} from '@angular/material';
import {FormControl, FormGroup} from '@angular/forms';
import {Moment} from 'moment';
import {MomentDateAdapter} from '@angular/material-moment-adapter';
import {ApiService, ConfirmDialogService, NotificationService} from '@app/core/services';
import {DATE_FORMATS_NO_DAYS} from '@app/constants';
import {ActivatedRoute} from '@angular/router';
import * as unifiedProcessViewActions from '@app/features/unifiedProcessView/unifiedProcessView.actions';
import * as actions from '@app/features/accounting/accounting.actions';
import {EditJournalEntryDialogComponent} from '@app/features/accounting/edit-journal-entry-dialog/edit-journal-entry-dialog.component';


@Component({
  selector: 'do-bookings-review',
  templateUrl: './bookings-review.component.html',
  styleUrls: ['./bookings-review.component.scss'],
  providers: [
    {provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE]},
    {provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS_NO_DAYS},
  ]
})
export class BookingsReviewComponent implements OnInit, OnDestroy {

  journalEntries: JournalEntry[] = [];
  groupedJournalEntries: {date: string, journalEntries: JournalEntry[]}[] = [];
  isLoading$: Observable<boolean>;
  refObjects$: Observable<RefObject[]>;

  selectedId: string;

  dateForm = new FormGroup({
    dateType: new FormControl(DateTypes.serviceDateEnd),
    fromDate: new FormControl(),
    toDate: new FormControl(),
  });

  filterValues = {
    [FilterNames.refObjectId]: '',
    [FilterNames.fromDate]: null,
    [FilterNames.toDate]: null
  };

  dateTypes = [
    {id: DateTypes.serviceDateEnd, name: 'Service date'},
    {id: DateTypes.preliminaryVatReturnDate, name: 'Preliminary vat return date'},
    {id: DateTypes.bookingDate, name: 'Booking date'},
    {id: DateTypes.documentDate, name: 'Document date'},
  ];

  private subscription: Subscription = new Subscription();

  constructor(
    private store: Store<State>,
    private dialog: MatDialog,
    private apiService: ApiService,
    private confirmDialogService: ConfirmDialogService,
    private notificationService: NotificationService,
    private route: ActivatedRoute
  ) {
    const journalEntriesSubscription = this.store.select(getJournalEntriesAll).subscribe(journalEntries => {
      this.journalEntries = journalEntries;
      this.groupJournalEntries(this.journalEntries, DateTypes.serviceDateEnd);
    });
    this.subscription.add(journalEntriesSubscription);
    this.isLoading$ = store.select(getJournalEntriesIsLoading);
    this.refObjects$ = this.store.select(getRefObjectsAll);

    this.filterDateSubscription();
    this.setParamDate();
  }

  ngOnInit() {
    this.store.dispatch(EntityActions.JournalEntriesActions.JournalEntriesLoad());
    this.store.dispatch(unifiedProcessViewActions.loadInformationUnits());
  }

  groupJournalEntries(journalEntries: JournalEntry[], type: DateTypes) {

    // object with dates as keys
    const groups = journalEntries.reduce((result, currentValue) => {
      let date;
      // if serviceDateEnd null use serviceDateStart
      if (type === DateTypes.serviceDateEnd) {
        date = (currentValue[type] && currentValue[type].slice(0, -3)) || currentValue.serviceDateStart.slice(0, -3);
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
    this.groupedJournalEntries = Object.keys(groups).map(date => {
      return {
        date,
        journalEntries: groups[date],
        type: this.dateForm.controls.dateType.value
      };
    });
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
    this.clearDateFilters();
  }

  clearDateFilters() {
    this.dateForm.controls.fromDate.patchValue(null);
    this.dateForm.controls.toDate.patchValue(null);
  }

  filterDateSubscription() {
    const fromDateSubscription = this.dateForm.get([FilterNames.fromDate]).valueChanges.subscribe(fromDateValue => {
      this.filterValues = {...this.filterValues, fromDate: fromDateValue ? new Date(fromDateValue) : null};
    });
    const toDateSubscription = this.dateForm.get([FilterNames.toDate]).valueChanges.subscribe(toDateValue => {
      this.filterValues = {...this.filterValues, toDate: toDateValue ? new Date(toDateValue) : null};
    });
    this.subscription.add(fromDateSubscription).add(toDateSubscription);
  }

  setParamDate() {
    const routeSubscription = this.route.queryParams.subscribe( params => {
      if (params.date) {
        const [year, month] = params.date.split('-');
        const startDate = month ? params.date : new Date(+year, 0);
        const endDate = new Date(+year, +month || 12, 0);
        this.dateForm.controls.fromDate.patchValue(startDate);
        this.dateForm.controls.toDate.patchValue(endDate);
      }
    });
    this.subscription.add(routeSubscription);
  }

  onSelectForPreview(journalEntry: JournalEntry) {
    const {informationUnitId} = journalEntry;
    const infoUnitSubscription = this.apiService.getInformationUnitById(informationUnitId).subscribe(infoUnit => {
      const previewFileUrl = this.apiService.getFileDataStreamUrl(infoUnit.fileData.id);
      this.dialog.open(DocumentDialogComponent, {
        width: '900px',
        height: '90vh',
        panelClass: ['dialog-centered', 'dialog-no-padding', 'dialog-visible'],
        data: previewFileUrl
      });
    });
    this.subscription.add(infoUnitSubscription);
  }

  onSelectForUpdate(journalEntry: JournalEntry) {
    const {id, status} = journalEntry;
    const updatedStatus = status === JournalEntryStatus.CREATED ? JournalEntryStatus.REVIEWED : JournalEntryStatus.CREATED;
    this.store.dispatch(EntityActions.JournalEntriesActions.UpdateJournalEntry({journalEntry: {id, status: updatedStatus}}));
  }

  onSelectRefObjectFilter(refObject) {
    this.filterValues = {...this.filterValues, refObjectId: refObject ? refObject.id : ''};
  }

  chosenMonthHandlerFromDate(date: Moment, datepicker: MatDatepicker<Moment>) {
    this.dateForm.controls.fromDate.patchValue(date);
    datepicker.close();
  }

  chosenMonthHandlerToDate(date: Moment, datepicker: MatDatepicker<Moment>) {
    this.dateForm.controls.toDate.patchValue(date.endOf('month'));
    datepicker.close();
  }

  onReview(journalEntries) {
    const mappedJournalEntries = this.mapForReview([...journalEntries]);
    this.store.dispatch(EntityActions.JournalEntriesActions.UpdateJournalEntries({journalEntries: mappedJournalEntries}));
  }

  onExport(journalEntries) {
    const saveDialogSubscription = this.confirmDialogService
      .open('Are you sure you want to continue?')
      .subscribe(result => {
        if (result) {
          const mappedJournalEntries = this.mapForExport([...journalEntries]);
          this.store.dispatch(EntityActions.JournalEntriesActions.UpdateJournalEntries({journalEntries: mappedJournalEntries}));
        }
      });
    this.subscription.add(saveDialogSubscription);
  }

  mapForReview(journalEntries) {
    // filtered by id because we have objects for grouping (GroupBy interface)
    const createdJournalEntries = journalEntries.filter(item => item.id && item.status === JournalEntryStatus.CREATED);
    return createdJournalEntries.map(item => ({id: item.id, status: JournalEntryStatus.REVIEWED}));
  }

  mapForExport(journalEntries) {
    // filtered by id because we have objects for grouping (GroupBy interface)
    const notExportedJournalEntries = journalEntries.filter(item => item.id && item.status !== JournalEntryStatus.EXPORTED);
    return notExportedJournalEntries.map(item => ({id: item.id, status: JournalEntryStatus.EXPORTED}));
  }

  deleteJournalEntry(entryId) {
    this.confirmDialogService.afterConfirm('Wollen Sie die Buchung wirklich löschen?', () =>
      new Promise((resolve) => this.store.dispatch(actions.deleteJournalEntry({entryId, resolve})))
        .then(success => {
            if (success) {
              this.notificationService.open('Journal entry successfully removed');
            } else {
              this.notificationService.open('Journal entry remove failed', 'Fail', 'snackbar-fail');
            }
          }
        )
    ).subscribe(() => null);
  }

  editJournalEntry(journalEntry) {
    const {refObjectId} = journalEntry;
    this.getCostCenters(refObjectId);
    const dialogRef = this.dialog.open(EditJournalEntryDialogComponent, {
      width: '640px',
      panelClass: 'dialog-centered',
      data: {
        accounts$: this.store.select(getBookingAccounts, {id: refObjectId}),
        taxAccounts$: this.store.select(getTaxAccounts, {id: refObjectId}),
        isLoadingAccounts$: this.store.select(getRefObjectsAccountsLoading),
        costCenters1$: this.store.select(getCostCenters1byRefObjectId, refObjectId),
        costCenters2$: this.store.select(getCostCenters2byRefObjectId, refObjectId),
        journalEntry
      }
    });

    const dialogSubscription = dialogRef.componentInstance.onUpdateJournalEntry.subscribe(updatedEntry => {
      this.store.dispatch(actions.updateManualBooking({ journalEntry: updatedEntry, refObjectId: updatedEntry.refObjectId }));
    });
    this.subscription.add(dialogSubscription);
  }

  getCostCenters(refObjectId) {
    this.store.dispatch(EntityActions.CostCentersActions.CostCentersLoad({refObjectId}));
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
