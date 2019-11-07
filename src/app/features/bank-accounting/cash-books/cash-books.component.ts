import {Component, OnInit} from '@angular/core';
import {CashBooksActions} from '@app/core/entities/cashBooks';
import {getCashBooksAll, getCashBooksIsLoading, getRefObjectsAll} from '@app/core/entities';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable} from 'rxjs';
import {CashBook, RefObject} from '@app/core/models';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';

@Component({
  selector: 'do-cash-books',
  templateUrl: './cash-books.component.html',
  styleUrls: ['./cash-books.component.scss']
})
export class CashBooksComponent implements OnInit {

  formGroup: FormGroup;
  cashBooks$: Observable<CashBook[]>;
  isLoading$: Observable<boolean>;
  refObjects$: Observable<RefObject[]>;
  filterCashBooksValue: object;
  selectedId: string;
  selectedCashBook: CashBook;

  constructor(
    private fb: FormBuilder,
    private store: Store<State>
  ) {
    this.formGroup = this.fb.group({
      name: [null, Validators.required],
      currency: [null, Validators.required],
      refObjectId: [null, Validators.required]
    });
  }

  ngOnInit() {
    this.store.dispatch(CashBooksActions.CashBooksLoad());
    this.cashBooks$ = this.store.select(getCashBooksAll);
    this.isLoading$ = this.store.select(getCashBooksIsLoading);
    this.refObjects$ = this.store.select(getRefObjectsAll);
  }

  createCashBook() {
    this.store.dispatch(CashBooksActions.UpsertCashBook({cashBook: this.formGroup.value}));
    this.clearRefObjectSelect();
  }

  onSelectCashBookForEdit(cashBook) {
    this.selectedCashBook = cashBook;
  }

  onSelectRefObjectFilter(refObject) {
    this.filterCashBooksValue = {...{refObjectId: refObject && refObject.id}};
  }

  clearFilters(event) {
    event.preventDefault();
    this.filterCashBooksValue = null;
    this.clearRefObjectSelect();
  }

  clearRefObjectSelect() {
    // Triggering input change in the reference object select value
    this.selectedId = this.selectedId === '' ? null : '';
  }

  onUpsertCashBook(cashBook) {
    this.store.dispatch(CashBooksActions.UpsertCashBook({cashBook}));
  }

}
