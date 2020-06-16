import {Component, OnDestroy, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {combineLatest, Observable, Subscription} from 'rxjs';
import { map, filter } from 'rxjs/operators';
import {ConfirmDialogService, UtilsService} from '@app/core/services';
import {TotalsDescriptor, Account} from '@app/core/models';
import {Dictionary} from '@ngrx/entity';
import { RRule } from 'rrule';

import {RefObjActions} from '@app/core/entities/refObjects';
import {
  getAccountsTotalsLoading,
  getBalanceSheetItemsLoading,
  getAccountTotalsByRefObjectId,
  getBalanceSheetTotalsByRefObjectId,
  getBookingAccounts
} from '@app/core/entities';

@Component({
  selector: 'do-buha-review',
  templateUrl: './buha-review.component.html',
  styleUrls: ['./buha-review.component.scss']
})
export class BuhaReviewComponent implements OnInit, OnDestroy {

  startDate: Date;
  endDate: Date = this.utilsService.today();
  maxDate: Date = this.utilsService.today();
  minDate: Date;

  balanceSheetTotals: Dictionary<Dictionary<TotalsDescriptor>> = {};
  accountTotals: Dictionary<Dictionary<TotalsDescriptor>> = {};
  bookingAccounts: Dictionary<Account[]> = {};
  datesList: Array<{ startDate: string; endDate: string; }> = [];

  isLoading: boolean;
  isManual: boolean;
  selectedRefObjectId: number;

  private subscription: Subscription = new Subscription();
  subscribedToRefObject: number[] = [];

  constructor(
    private store: Store<State>,
    private utilsService: UtilsService,
    private confirmDialogService: ConfirmDialogService) {
  }

  ngOnInit() {
    const accountsTotalsLoadingSubscription = this.store.select(getAccountsTotalsLoading);
    const balanceSheetItemsLoadingSubscription = this.store.select(getBalanceSheetItemsLoading);

    const loadingStateSubscription = combineLatest( accountsTotalsLoadingSubscription, balanceSheetItemsLoadingSubscription)
      .pipe(map(([accountsTotalsIsLoading, balanceSheetItemsIsLoading]) => accountsTotalsIsLoading || balanceSheetItemsIsLoading))
      .subscribe((result) => this.isLoading = result);

    this.subscription.add(loadingStateSubscription);
  }

  handleManualToggle() {
    if (this.isManual) {
      this.datesList = [];
    } else {
      this.createDatesList();
    }
  }

  // creates a list of dates with a first and a last days of the month
  // from beginning of a year until the current month
  createDatesList() {
    const today = this.utilsService.today();
    const ruleObject: any = {
      freq: RRule.MONTHLY,
      bymonthday: 1,
      interval: 1,
      dtstart: this.utilsService.startOfYear(),
      until: today
    };

    const rule = new RRule(ruleObject);
    const datesArray = rule.all().map(date => {
      const startDate = this.utilsService.dateToString(date);
      const endDate = this.utilsService.dateToString(this.utilsService.dateToEndOfMonth(date));
      return { startDate, endDate };
    });

    datesArray[datesArray.length - 1].endDate = this.utilsService.dateToString(today);

    this.datesList = datesArray;
    this.fetchTotalsForDateList();
  }

  fetchReviewData() {
    const startDate = this.utilsService.dateToString(this.startDate);
    const endDate = this.utilsService.dateToString(this.endDate);
    const newDatesArray = [...this.datesList, { startDate,  endDate }];
    const oldDatesListLength = this.datesList.length;

    // make sure the list contains only of unique date pairs
    this.datesList = Array.from(new Set(newDatesArray.map(x => JSON.stringify(x)))).map(x => JSON.parse(x));

    if (this.datesList.length !== oldDatesListLength) {
      this.fetchTotalsForDateList();
    }
  }

  fetchTotalsForDateList() {
    const refObjectId = this.selectedRefObjectId;

    this.datesList.forEach(item => {
      const queueObject = { ...item, refObjectId };

      this.store.dispatch(RefObjActions.loadBookingAccountsTotals(queueObject));
      this.store.dispatch(RefObjActions.loadBalanceSheetsItemsTotals(queueObject));
    });
  }

  handleSelectRefObject(refObjectId) {
    this.selectedRefObjectId = refObjectId;
    if (refObjectId) {
      this.getBuhaReview(refObjectId);
      this.createDatesList();
    }
  }

  getBuhaReview(refObjectId) {
    // checking to prevent subsequential subscriptions for the current refObject
    if (!this.subscribedToRefObject.includes(refObjectId)) {
      this.subscribedToRefObject.push(refObjectId);

      const balanceTotalsSubscription = this.store.select(getBalanceSheetTotalsByRefObjectId, refObjectId)
        .pipe(filter(x => !!x))
        .subscribe(data => {
          this.balanceSheetTotals[refObjectId] = data;
        });
      const accountsTotalsSubscription = this.store.select(getAccountTotalsByRefObjectId, refObjectId)
        .pipe(filter(x => !!x))
        .subscribe(data => {
          const evaluatedTotals = {};
          const keys = Object.keys(data);
          const refObjAccounts = this.bookingAccounts[refObjectId];

          keys.forEach(key => {
            const current = {...data[key]};
            const newValue = {};
            // maping acount names instead of numbers
            Object.keys(current.value).forEach(valueKey => {
              const foundAccount = refObjAccounts.find(account => account.accountNumber === +valueKey);
              newValue[foundAccount ? foundAccount.name : valueKey] = current.value[valueKey];
            });

            current.value = newValue;
            evaluatedTotals[key] = current;
          });
          this.accountTotals[refObjectId] = evaluatedTotals;
        });
      const bookingAccountsSubscription = this.store.select(getBookingAccounts, {id: refObjectId})
        .subscribe(data => {
          this.bookingAccounts[refObjectId] = data;
        });

      this.subscription
        .add(balanceTotalsSubscription)
        .add(bookingAccountsSubscription)
        .add(accountsTotalsSubscription);
    }
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
