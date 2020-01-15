import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable, Subscription} from 'rxjs';
import {
  getInfoUnitsAll,
  getPaging,
  getPaymentsAll,
  getRefObjectsAll,
  getTransactionsAll,
  getTransactionsIsLoading
} from '@app/core/entities';
import * as actions from '../bank-accounting.actions';
import {TransactionsActions} from '@app/core/entities/transactions';
import {TransactionsGridComponent} from '../transactions/transactions-grid/transactions-grid.component';
import {InfoUnitGridComponent} from '@app/components/infoUnit/info-unit-grid/info-unit-grid.component';
import {InformationUnit, Paging, RefObject} from '@app/core/models';

@Component({
  selector: 'do-matching',
  templateUrl: './matching.component.html',
  styleUrls: ['./matching.component.scss']
})
export class MatchingComponent implements OnInit, OnDestroy {

  informationUnits: InformationUnit[];
  refObjects$: Observable<RefObject[]>;
  categoriesFilterList = [];
  transactions$: Observable<any[]>;
  paging$: Observable<Paging>;
  isLoadingTransaction$: Observable<boolean>;

  filterInfoUnitsValues: object;
  filterTransactionsValue: number;
  selectedFilterCategory = '';
  paymentId: number;
  isPayments = true;
  selectedId: string;
  accountType = 'bankAccount';

  private subscription: Subscription = new Subscription();

  @ViewChild(TransactionsGridComponent, {static: false}) transactionsGridComponent: TransactionsGridComponent;

  @ViewChild(InfoUnitGridComponent, {static: false}) infoUnitGridComponent: InfoUnitGridComponent;


  constructor(private store: Store<State>) {
    this.store.dispatch(actions.loadInformationUnits());
    this.refObjects$ = this.store.select(getRefObjectsAll);
    const infoUnitSubscription = this.store.select(getInfoUnitsAll).subscribe(infoUnits => {
      if (infoUnits.length) {
        this.informationUnits = infoUnits.filter(infoUnit => !infoUnit.txInfoUnitMatchings.length);
        this.getCategoriesList(infoUnits);
      }
    });
    const paymentsSubscription = this.store.select(getPaymentsAll).subscribe((payments => {
      const filteredPayments = payments.filter(account => account.accountType === this.accountType);
      this.isPayments = !!(filteredPayments && filteredPayments.length);
      }
    ));
    this.subscription.add(infoUnitSubscription).add(paymentsSubscription);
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
    this.selectedId = this.selectedId === '' ? null : '';
  }

  onSelectRefObject(refObject) {
    this.filterInfoUnitsValues = {...{refObjectId: refObject && refObject.id}};
    this.selectedFilterCategory = '';
  }

  onSelectPaymentAccount(payment) {
    if (payment && payment.id && this.paymentId !== payment.id) {
      this.paymentId = payment.id;
      this.handleBankAccountTransactions();
    }
  }

  handleBankAccountTransactions() {
    this.store.dispatch(TransactionsActions.TransactionsLoad({paymentId: this.paymentId, page: null, size: null}));
    this.transactions$ = this.store.select(getTransactionsAll);
    this.paging$ = this.store.select(getPaging);
    this.isLoadingTransaction$ = this.store.select(getTransactionsIsLoading);
  }

  createMatching() {
    const infoUnitsSelected = this.infoUnitGridComponent.selection.selected;
    const infoUnitsFiltered = this.infoUnitGridComponent.dataSource.filteredData;
    const transactionsSelected = this.transactionsGridComponent.selection.selected.filter(item => item.checked);

    const informationUnitIds = this.filterArrayByArray(infoUnitsSelected, infoUnitsFiltered).map(item => item.id);
    const transactionIds = transactionsSelected.map(item => item.id);

    const matchingObj = {
      informationUnitIds,
      transactionIds
    };

    this.store.dispatch(actions.createMatching(matchingObj));
    this.clearSelections();
  }

  filterArrayByArray(arr, arrFilter) {
    return arr.filter(el => arrFilter.some(item => item.id === el.id));
  }

  clearFilters(event) {
    event.preventDefault();
    this.filterInfoUnitsValues = null;
    this.selectedFilterCategory = '';
    // Triggering input change in the reference object select value
    this.selectedId = this.selectedId === '' ? null : '';
  }

  clearSelections() {
    this.infoUnitGridComponent.selection.clear();
    this.transactionsGridComponent.uncheckRows();
  }

  onPaginate({page, size}) {
    this.store.dispatch(TransactionsActions.TransactionsLoad({paymentId: this.paymentId, page, size}));
    this.transactionsGridComponent.selection.clear();
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
