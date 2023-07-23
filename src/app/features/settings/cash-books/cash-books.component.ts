import { Component, OnInit } from '@angular/core';
import { CashBooksActions } from '@app/core/entities/cashBooks';
import { getCashBooksAll, getCashBooksIsLoading } from '@app/core/entities';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable } from 'rxjs';
import { CashBook, NodeTypeIds, RefObject } from '@app/shared/models';
import { MatDialog } from '@angular/material/dialog';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { UpsertCashBookDialogComponent } from './upsert-cash-book-dialog/upsert-cash-book-dialog.component';

export interface FilterCashBook extends RefObject {
  search: string;
  refObjectId: string | number;
}

@UntilDestroy()
@Component({
  selector: 'do-cash-books',
  templateUrl: './cash-books.component.html',
  styleUrls: ['./cash-books.component.scss'],
})
export class CashBooksComponent implements OnInit {
  cashBooks$: Observable<CashBook[]>;

  isLoading$: Observable<boolean>;

  nodeTypeIds = NodeTypeIds;

  filterCashBooksValue: FilterCashBook = {
    search: '',
    refObjectId: '',
  };

  constructor(private store: Store<State>, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.store.dispatch(CashBooksActions.CashBooksLoad());
    this.cashBooks$ = this.store.select(getCashBooksAll);
    this.isLoading$ = this.store.select(getCashBooksIsLoading);
  }

  onSelectRefObjectFilter(refObject: RefObject): void {
    const search = (this.filterCashBooksValue && this.filterCashBooksValue.search) || '';
    if (refObject) {
      this.filterCashBooksValue = { ...{ search, refObjectId: refObject.id } };
    } else {
      this.filterCashBooksValue = { ...{ search, refObjectId: '' } };
    }
  }

  openDialog(cashBook = null): void {
    const dialogRef = this.dialog.open(UpsertCashBookDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
      data: cashBook,
    });

    dialogRef.componentInstance.upsertCashBook.pipe(untilDestroyed(this)).subscribe((updatedCashBook) => {
      this.store.dispatch(CashBooksActions.UpsertCashBook({ cashBook: updatedCashBook }));
    });
  }

  applyFilter(search: string): void {
    const refObjectId = (this.filterCashBooksValue && this.filterCashBooksValue.refObjectId) || '';
    this.filterCashBooksValue = { ...{ search, refObjectId } };
  }
}
