import {Component, OnDestroy, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {combineLatest, Subscription} from 'rxjs';
import { map, filter } from 'rxjs/operators';
import {UtilsService} from '@app/core/services';
import {TotalsDescriptor, Account, AccountTotalsDescriptor} from '@app/core/models';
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

  displayedAccountCategories: Array<TotalsDescriptor>;
  accountCategories: Dictionary<Array<TotalsDescriptor>> = {};
  accountTotals: Dictionary<Array<AccountTotalsDescriptor>> = {};
  bookingAccounts: Dictionary<Account[]> = {};
  datesList: Array<{ startDate: string; endDate: string; monthKey: string; }> = [];
  datesRange: { startDate: string; endDate: string; } = { startDate: null, endDate: null };

  isLoading: boolean;
  selectedRefObjectId: number;

  private subscription: Subscription = new Subscription();
  subscribedToRefObject: number[] = [];

  constructor(
    private store: Store<State>,
    private utilsService: UtilsService) {
  }

  ngOnInit() {
    const accountsTotalsLoadingSubscription = this.store.select(getAccountsTotalsLoading);
    const balanceSheetItemsLoadingSubscription = this.store.select(getBalanceSheetItemsLoading);

    const loadingStateSubscription = combineLatest( accountsTotalsLoadingSubscription, balanceSheetItemsLoadingSubscription)
      .pipe(map(([accountsTotalsIsLoading, balanceSheetItemsIsLoading]) => accountsTotalsIsLoading || balanceSheetItemsIsLoading))
      .subscribe((result) => this.isLoading = result);

    this.subscription.add(loadingStateSubscription);
  }

  // creates a list of dates with a first and a last days of the month
  // from beginning of a year until the current month
  createDatesList() {
    const today = this.utilsService.today();
    const startOfTheYear = this.utilsService.startOfYear();

    this.datesRange.startDate = this.utilsService.dateToString(startOfTheYear);
    this.datesRange.endDate = this.utilsService.dateToString(today);

    const ruleObject: any = {
      freq: RRule.MONTHLY,
      bymonthday: -1,
      interval: 1,
      dtstart: startOfTheYear,
      until: today
    };

    const rule = new RRule(ruleObject);
    const datesArray = rule.all().map(date => {
      const dateString = this.utilsService.dateToString(date);
      const startDate = dateString;
      const endDate = this.utilsService.dateToString(this.utilsService.dateToEndOfMonth(date));
      const monthKey = this.utilsService.dateOnlyStringToYearAndMonth(dateString);
      return { startDate, endDate, monthKey };
    });

    datesArray[datesArray.length - 1].endDate = this.utilsService.dateToString(today);

    this.datesList = datesArray;
    this.fetchTotalsForDateList();
  }

  fetchTotalsForDateList() {
    const queueObject = { ...this.datesRange, refObjectId: this.selectedRefObjectId };

    this.store.dispatch(RefObjActions.loadBookingAccountsTotals(queueObject));
    this.store.dispatch(RefObjActions.loadAccountCategories(queueObject));
  }

  handleSelectRefObject(refObjectId) {
    const refObjectIdIsNew = this.selectedRefObjectId !== refObjectId;
    this.selectedRefObjectId = refObjectId;

    if (refObjectId && refObjectIdIsNew) {
      this.getBuhaReview(refObjectId);
      this.createDatesList();
    }
  }

  getBuhaReview(refObjectId) {
    // checking to prevent subsequent subscriptions for the current refObject
    if (!this.subscribedToRefObject.includes(refObjectId)) {
      this.subscribedToRefObject.push(refObjectId);

      const balanceTotalsSubscription = this.store.select(getBalanceSheetTotalsByRefObjectId, refObjectId)
        .pipe(filter(x => !!x))
        .subscribe(data => {
          this.accountCategories[refObjectId] = data.map(item => ({...item, displayName: item.categoryName}));
        });

      const bookingAccountsSubscription = this.store.select(getBookingAccounts, {id: refObjectId})
        .subscribe(data => this.bookingAccounts[refObjectId] = data);

      const accountsTotalsSubscription = this.store.select(getAccountTotalsByRefObjectId, refObjectId)
        .pipe(filter(x => !!x))
        .subscribe(data => {
          const refObjAccounts = this.bookingAccounts[refObjectId];
          this.accountTotals[refObjectId] = data.map((total: TotalsDescriptor) => {
            const foundAccount = refObjAccounts.find(account => account.accountNumber === total.accountNumber);
            return { ...total, displayName: foundAccount ? foundAccount.name : total.accountNumber + ''};
          });
        });

      this.subscription
        .add(bookingAccountsSubscription)
        .add(accountsTotalsSubscription)
        .add(balanceTotalsSubscription);
    }
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
