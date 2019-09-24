import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {InformationUnit} from '@app/core/models';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {getInfoUnitsAll, getPaymentsAll, getTransactionsAll, getTransactionsIsLoading} from '@app/core/entities';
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
  transactions: any[];
  isLoadingTransaction$: Observable<boolean>;

  filterInfoUnitsValues: object;
  filterTransactionsValue: number;
  selectedFilterCategory = '';
  paymentId: number;
  isPayments = true;

  private subscription: Subscription = new Subscription();

  @ViewChild(TransactionsGridComponent, {static: false}) transactionsGridComponent: TransactionsGridComponent;

  @ViewChild(InfoUnitGridComponent, {static: false}) infoUnitGridComponent: InfoUnitGridComponent;


  constructor(private store: Store<State>) {
    this.store.dispatch(actions.loadInformationUnits());
    const infoUnitSubscription = this.store.select(getInfoUnitsAll).subscribe(infoUnits => {
      if (infoUnits.length) {
        this.informationUnits = infoUnits;
        this.getCategoriesList(infoUnits);
      }
    });
    this.store.select(getPaymentsAll).subscribe((
      payments => this.isPayments = !!(payments && payments.length)
    ));
    this.subscription.add(infoUnitSubscription);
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
    if (payment && payment.id) {
      if (this.paymentId !== payment.id) {
        this.paymentId = payment.id;
        this.store.dispatch(TransactionsActions.TransactionsLoad({paymentId: this.paymentId}));
        const transactionsSubscription = this.store.select(getTransactionsAll).subscribe(
          // TODO: remove slicing when will be real transactions data
          transactions =>  this.transactions = transactions.slice(0, 100)
        );
        this.subscription.add(transactionsSubscription);
        this.isLoadingTransaction$ = this.store.select(getTransactionsIsLoading);
      }
    }
  }

  createMatching() {
    const infoUnitsSelected = this.infoUnitGridComponent.selection.selected;
    const transactionsSelected = this.transactionsGridComponent.selection.selected;
    const infoUnitsFiltered = this.infoUnitGridComponent.dataSource.filteredData;
    const transactionsFiltered = this.transactionsGridComponent.dataSource.filteredData;

    const informationUnitIds = this.filterArrayByArray(infoUnitsSelected, infoUnitsFiltered).map(item => item.id);
    const transactionIds = this.filterArrayByArray(transactionsSelected, transactionsFiltered).map(item => item.id);

    const matchingObj = {
      informationUnitIds,
      transactionIds
    };

    console.log(matchingObj);
    this.store.dispatch(actions.createMatching(matchingObj));
    this.clearSelections();
  }

  filterArrayByArray(arr, arrFilter) {
    return arr.filter(el => arrFilter.some(item => item.id === el.id));
  }

  clearFilters(event) {
    event.preventDefault();
    this.infoUnitGridComponent.dataSource.filter = '';
  }

  clearSelections() {
    this.infoUnitGridComponent.selection.clear();
    this.transactionsGridComponent.selection.clear()
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
