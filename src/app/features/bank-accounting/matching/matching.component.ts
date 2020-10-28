import {Component, OnDestroy, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Subject, Subscription} from 'rxjs';
import {
  EntityActions,
  getInfoUnitsAll,
  getPaymentsAll,
  getTransactionsAll
} from '@app/core/entities';
import * as actions from '../bank-accounting.actions';
import {InformationUnit, Transaction} from '@app/core/models';

@Component({
  selector: 'do-matching',
  templateUrl: './matching.component.html',
  styleUrls: ['./matching.component.scss']
})
export class MatchingComponent implements OnInit, OnDestroy {

  informationUnits: InformationUnit[];
  filteredInformationUnits: InformationUnit[];
  categoriesFilterList = [];
  filterInfoUnitsValues: object;
  selectedFilterCategory = '';
  isPayments = true;
  selectedId: string;
  transactionIds: number[] = [];
  infoUnitIds: number[] = [];
  transactions: Transaction[];
  selectedTransactions: Transaction[];
  clearSelection: Subject<any> = new Subject();

  private subscription: Subscription = new Subscription();

  constructor(
    private store: Store<State>
  ) {
    this.store.dispatch(EntityActions.InfoUnitsActions.loadInfoUnits());
    const infoUnitSubscription = this.store.select(getInfoUnitsAll).subscribe(infoUnits => {
      if (infoUnits.length) {
        this.informationUnits = infoUnits.filter(infoUnit => !infoUnit.txInfoUnitMatchings.length);
        this.filteredInformationUnits = infoUnits.filter(infoUnit => infoUnit.txInfoUnitMatchings.length);
        this.getCategoriesList(infoUnits);
      }
    });
    const paymentsSubscription = this.store.select(getPaymentsAll).subscribe((payments => {
        if (payments && payments.length) {
          this.isPayments = !!payments;
        }
      }
    ));
    const transactionSubscription = this.store.select(getTransactionsAll).subscribe(transactions =>
      this.transactions = transactions
    );
    this.subscription.add(infoUnitSubscription).add(paymentsSubscription).add(transactionSubscription);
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

  selectCategory(category) {
    this.filterInfoUnitsValues = {...{category}};
    this.selectedFilterCategory = category;
    this.selectedId = this.selectedId === '' ? null : '';
  }

  onSelectRefObject(refObject) {
    this.filterInfoUnitsValues = {...{refObjectId: refObject && refObject.id}};
    this.selectedFilterCategory = '';
  }

  createMatching() {
    const matchingObj = {
      informationUnitIds: this.infoUnitIds,
      transactionIds: this.transactionIds
    };
    this.store.dispatch(actions.createMatching(matchingObj));
    this.clearSelections();
  }

  clearFilters(event) {
    event.preventDefault();
    this.filterInfoUnitsValues = null;
    this.selectedFilterCategory = '';
    // Triggering input change in the reference object select value
    this.selectedId = this.selectedId === '' ? null : '';
  }

  clearSelections() {
    this.clearSelection.next();
  }

  onSelectTransactions(transactionIds) {
    // setTimeout is used for fix two ways data binding error: "Expression has changed after it was checked..."
    setTimeout(() => this.transactionIds = transactionIds, 10);
  }

  onSelectInfoUnits(infoUnits) {
    const infoUnitIds = infoUnits.map(item => item.id);
    // setTimeout is used for fix two ways data binding error: "Expression has changed after it was checked..."
    setTimeout(() => this.infoUnitIds = infoUnitIds, 10);
  }

  selectMatchedInfoUnit(infoUnit) {
    const transactionIdsArrays = infoUnit.txInfoUnitMatchings.map(item => item.transactionIds);
    const transactionIds = [].concat.apply([], transactionIdsArrays);
    this.selectedTransactions = this.transactions.filter((item) => {
      return transactionIds.indexOf(item.id) !== -1;
    });
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
