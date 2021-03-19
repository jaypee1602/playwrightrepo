import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Subject } from 'rxjs';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import {
  EntityActions,
  getInfoUnitsAll,
  getPaymentsAll,
  getTransactionsAll,
} from '@app/core/entities';
import {
  InformationUnit,
  InfoUnitMatchingStatus,
  PaymentAccount,
  Transaction,
} from '@app/core/models';
import * as actions from '../bank-accounting.actions';

@UntilDestroy()
@Component({
  selector: 'do-matching',
  templateUrl: './matching.component.html',
  styleUrls: ['./matching.component.scss'],
})
export class MatchingComponent {
  notMatchedInfoUnits: InformationUnit[];

  matchedInfoUnits: InformationUnit[];

  categoriesFilterList = [];

  filterInfoUnitsValues: object;

  selectedFilterCategory = '';

  payments: PaymentAccount[] = [];

  selectedId: string;

  transactionIds: number[] = [];

  infoUnitIds: number[] = [];

  transactions: Transaction[];

  selectedTransactions: Transaction[];

  clearSelection: Subject<any> = new Subject();

  constructor(private store: Store<State>) {
    this.store.dispatch(EntityActions.InfoUnitsActions.loadInfoUnits());
    this.store
      .select(getInfoUnitsAll)
      .pipe(untilDestroyed(this))
      .subscribe((infoUnits) => {
        if (infoUnits.length) {
          this.notMatchedInfoUnits = infoUnits.filter(
            (infoUnit) =>
              infoUnit.status >= InfoUnitMatchingStatus.TO_BE_MATCHED &&
              infoUnit.status <= InfoUnitMatchingStatus.PARTIALLY_MATCHED,
          );
          this.matchedInfoUnits = infoUnits.filter(
            (infoUnit) => infoUnit.status === InfoUnitMatchingStatus.MATCHED,
          );
          // this.getCategoriesList(infoUnits);
        }
      });
    this.store
      .select(getPaymentsAll)
      .pipe(untilDestroyed(this))
      .subscribe((payments) => {
        if (payments && payments.length) {
          this.payments = [...payments];
        }
      });
    this.store
      .select(getTransactionsAll)
      .pipe(untilDestroyed(this))
      .subscribe((transactions) => {
        this.transactions = transactions;
      });
  }

  getCategoriesList(infoUnits) {
    this.categoriesFilterList = [];
    const categories = infoUnits
      .map((item) => item.category)
      .filter((item) => !!item);
    const counts = {};
    for (let i = 0; i < categories.length; i += 1) {
      counts[categories[i]] = 1 + (counts[categories[i]] || 0);
    }
    // eslint-disable-next-line
		for (const [ key, value ] of Object.entries(counts)) {
      this.categoriesFilterList.push({
        name: key.toString(),
        count: value,
      });
    }
  }

  selectCategory(category) {
    this.filterInfoUnitsValues = { ...{ category } };
    this.selectedFilterCategory = category;
    this.selectedId = this.selectedId === '' ? null : '';
  }

  onSelectRefObject(refObject) {
    this.filterInfoUnitsValues = {
      ...{ refObjectId: refObject && refObject.id },
    };
    this.selectedFilterCategory = '';
  }

  createMatching() {
    const matchingObj = {
      informationUnitIds: this.infoUnitIds,
      transactionIds: this.transactionIds,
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
    setTimeout(() => {
      this.transactionIds = transactionIds;
    }, 10);
  }

  onSelectInfoUnits(infoUnits) {
    const infoUnitIds = infoUnits.map((item) => item.id);
    // setTimeout is used for fix two ways data binding error: "Expression has changed after it was checked..."
    setTimeout(() => {
      this.infoUnitIds = infoUnitIds;
    }, 10);
  }

  selectMatchedInfoUnit(infoUnit) {
    const transactionIdsArrays = infoUnit.txInfoUnitMatchings.map(
      (item) => item.transactionIds,
    );
    const transactionIds = [...transactionIdsArrays];
    this.selectedTransactions = this.transactions.filter(
      (item) => transactionIds.indexOf(item.id) !== -1,
    );
  }
}
