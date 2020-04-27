import {Component, OnDestroy, OnInit} from '@angular/core';
import {CashBooksActions} from '@app/core/entities/cashBooks';
import {getCashBooksAll, getCashBooksIsLoading, getRefObjectsAll} from '@app/core/entities';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable, Subscription} from 'rxjs';
import {CashBook, RefObject} from '@app/core/models';
import {MatDialog} from '@angular/material';
import {UpsertCashBookDialogComponent} from './upsert-cash-book-dialog/upsert-cash-book-dialog.component';

@Component({
  selector: 'do-cash-books',
  templateUrl: './cash-books.component.html',
  styleUrls: ['./cash-books.component.scss']
})
export class CashBooksComponent implements OnInit, OnDestroy {

  cashBooks$: Observable<CashBook[]>;
  isLoading$: Observable<boolean>;
  refObjects$: Observable<RefObject[]>;
  selectedId: string;

  filterCashBooksValue = {
    search: '',
    refObjectId: ''
  };

  private subscription: Subscription = new Subscription();

  constructor(
    private store: Store<State>,
    private dialog: MatDialog
  ) {
  }

  ngOnInit() {
    this.store.dispatch(CashBooksActions.CashBooksLoad());
    this.cashBooks$ = this.store.select(getCashBooksAll);
    this.isLoading$ = this.store.select(getCashBooksIsLoading);
    this.refObjects$ = this.store.select(getRefObjectsAll);
  }

  onSelectRefObjectFilter(refObject) {
    const search = this.filterCashBooksValue && this.filterCashBooksValue.search || '';
    if (refObject) {
      this.filterCashBooksValue = {...{search, refObjectId: refObject.id}};
    } else {
      this.filterCashBooksValue = {...{search, refObjectId: ''}};
    }
  }

  clearRefObjectSelect() {
    // Triggering input change in the reference object select value
    this.selectedId = this.selectedId === '' ? null : '';
  }

  openDialog(cashBook = null) {
    const dialogRef = this.dialog.open(UpsertCashBookDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
      data: cashBook
    });

    const dialogSubscription = dialogRef.componentInstance.onUpsertCashBook.subscribe(cashBook => {
      this.store.dispatch(CashBooksActions.UpsertCashBook({cashBook}));
      this.clearRefObjectSelect();
    });
    this.subscription.add(dialogSubscription);
  }

  applyFilter(filterValue) {
    const refObjectId = this.filterCashBooksValue && this.filterCashBooksValue.refObjectId || '';
    this.filterCashBooksValue = {...{search: filterValue.trim().toLowerCase(), refObjectId}};
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
