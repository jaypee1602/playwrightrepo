import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {InformationUnit} from '@app/core/models';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {getInfoUnitsAll, getTransactionsAll, getTransactionsIsLoading} from '@app/core/entities';
import * as actions from './matching.actions';
import {Observable, Subscription} from 'rxjs';
import {TransactionsActions} from '@app/core/entities/transactions';
import {TransactionsGridComponent} from '../transactions/transactions-grid/transactions-grid.component';
import {InfoUnitGridComponent} from '@app/components/infoUnit/info-unit-grid/info-unit-grid.component';

@Component({
  selector: 'do-matching',
  templateUrl: './matching.component.html',
  styleUrls: ['./matching.component.scss']
})
export class MatchingComponent implements OnInit, OnDestroy {

  informationUnits: InformationUnit[];
  categoriesFilterList = [];
  transactions$: Observable<any[]>;
  isLoadingTransaction$: Observable<boolean>;

  filterInfoUnitsValues: object;
  filterTransactionsValue: number;
  selectedFilterCategory = '';

  infoUnitSubscription: Subscription;

  @ViewChild(TransactionsGridComponent, {static: false})
  private transactionsGridComponent: TransactionsGridComponent;

  @ViewChild(InfoUnitGridComponent, {static: false})
  private infoUnitGridComponent: InfoUnitGridComponent;


  constructor(private store: Store<State>) {
    this.store.dispatch(actions.loadInformationUnits());
    this.infoUnitSubscription = this.store.select(getInfoUnitsAll).subscribe(infoUnits => {
      if (infoUnits.length) {
        this.informationUnits = infoUnits;
        this.getCategoriesList(infoUnits);
      }
    });
    this.store.dispatch(TransactionsActions.TransactionsLoad());
    this.transactions$ = this.store.select(getTransactionsAll);
    this.isLoadingTransaction$ = this.store.select(getTransactionsIsLoading);
  }

  ngOnInit() {
  }

  getCategoriesList(infoUnits) {
    this.categoriesFilterList = [];
    const categories = infoUnits.map(item => item.category).filter(item => !!item);
    const counts = {};
    for (let i = 0; i < categories.length; i++) {
      counts[categories[i]] = 1 + (counts[categories[i]] || 0);
    }
    for (const [key, value] of Object.entries(counts)) {
      this.categoriesFilterList.push({name: key.toString(), count: value});
    }
  }

  selectCategory(categoryName) {
    this.filterInfoUnitsValues = {...{categoryName}};
    this.selectedFilterCategory = categoryName;
  }

  onSelectRefObject(refObject) {
    this.filterInfoUnitsValues = {...{refObjectId: refObject && refObject.id}};
    this.selectedFilterCategory = '';
  }

  onSelectPaymentMethod(payment) {
    this.filterTransactionsValue = payment && payment.id;
  }

  match() {
    const infoUnitsSelected = this.infoUnitGridComponent.selection.selected;
    const transactionsSelected = this.transactionsGridComponent.selection.selected;
    const infoUnitsFilter = this.infoUnitGridComponent.dataSource.filteredData;
    const transactionsFilter = this.transactionsGridComponent.dataSource.filteredData;

    const matchObj = {
      infoUnitIds: this.filterArraybyArray(infoUnitsSelected, infoUnitsFilter).map(item => item.id),
      transactionIds: this.filterArraybyArray(transactionsSelected, transactionsFilter).map(item => item.id),
    };
    console.log(matchObj);
  }

  filterArraybyArray(arr, arrFilter) {
    return arr.filter(el => arrFilter.some(item => item.id === el.id));
  }

  clearFilters(event) {
    event.preventDefault();
    this.infoUnitGridComponent.dataSource.filter = '';
  }

  ngOnDestroy() {
    this.infoUnitSubscription.unsubscribe();
  }

}
