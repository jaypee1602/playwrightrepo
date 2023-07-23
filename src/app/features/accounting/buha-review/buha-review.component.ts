import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { combineLatest } from 'rxjs';
import { map, filter } from 'rxjs/operators';
import { UtilsService } from '@app/shared/services/local';
import { TotalsDescriptor, AccountTotalsDescriptor, AccountAmountsCalculation } from '@app/shared/models';
import { Dictionary } from '@ngrx/entity';
import { RRule } from 'rrule';

import { RefObjActions } from '@app/core/entities/refObjects';
import {
  getAccountsTotalsLoading,
  getBalanceSheetItemsLoading,
  getAccountTotalsByRefObjectId,
  getBalanceSheetTotalsByRefObjectId,
} from '@app/core/entities';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-buha-review',
  templateUrl: './buha-review.component.html',
  styleUrls: ['./buha-review.component.scss'],
})
export class BuhaReviewComponent implements OnInit {
  displayedAccountCategories: Array<TotalsDescriptor>;

  accountCategories: Dictionary<Array<TotalsDescriptor>> = {};

  accountTotals: Dictionary<Array<AccountTotalsDescriptor>> = {};

  datesList: Array<{
    startDate: string;
    endDate: string;
    monthKey: string;
  }> = [];

  datesRange: { startDate: string; endDate: string } = {
    startDate: null,
    endDate: null,
  };

  endDate: Date;

  startDate: Date;

  readonly currentYear = this.utilsService.currentYearAsNumber();

  activeYear = this.utilsService.currentYearAsNumber();

  isLoading: boolean;

  selectedRefObjectId: number;

  subscribedToRefObject: number[] = [];

  constructor(private store: Store<State>, private utilsService: UtilsService) {
    this.calculateDatesRange();
  }

  ngOnInit(): void {
    const accountsTotalsLoadingSubscription = this.store.select(getAccountsTotalsLoading);
    const balanceSheetItemsLoadingSubscription = this.store.select(getBalanceSheetItemsLoading);

    combineLatest([accountsTotalsLoadingSubscription, balanceSheetItemsLoadingSubscription])
      .pipe(
        map(
          ([accountsTotalsIsLoading, balanceSheetItemsIsLoading]) =>
            accountsTotalsIsLoading || balanceSheetItemsIsLoading,
        ),
      )
      .pipe(untilDestroyed(this))
      .subscribe((result) => {
        this.isLoading = result;
      });
  }

  // creates a list of dates with a first and a last days of the month
  // from beginning of a year until the current month
  createDatesList(): void {
    this.datesRange.startDate = this.utilsService.dateToISODate(this.startDate);
    this.datesRange.endDate = this.utilsService.dateToISODate(this.endDate);

    const ruleObject = {
      freq: RRule.MONTHLY,
      bymonthday: -1,
      interval: 1,
      dtstart: this.startDate,
      until: this.endDate,
    };

    const rule = new RRule(ruleObject);
    const datesArray = rule.all().map((date) => {
      const dateString = this.utilsService.dateToISODate(date);
      const startDate = dateString;
      const endDate = this.utilsService.dateToISODate(this.utilsService.dateToEndOfMonth(date));
      const monthKey = this.utilsService.dateOnlyStringToYearAndMonth(dateString);
      return { startDate, endDate, monthKey };
    });

    datesArray[datesArray.length - 1].endDate = this.utilsService.dateToISODate(this.endDate);

    this.datesList = datesArray;
    this.fetchTotalsForDateList();
  }

  fetchTotalsForDateList(): void {
    const queueObject = {
      ...this.datesRange,
      refObjectId: this.selectedRefObjectId,
    };

    this.store.dispatch(RefObjActions.loadBookingAccountsTotals(queueObject));
    this.store.dispatch(RefObjActions.loadAccountCategories(queueObject));
  }

  private calculateDatesRange() {
    this.startDate = this.utilsService.startOfYear(this.utilsService.yearNumberToDate(this.activeYear));
    this.endDate =
      this.activeYear === this.currentYear
        ? this.utilsService.today()
        : this.utilsService.dateToEndOfYear(this.utilsService.yearNumberToDate(this.activeYear));
  }

  onChangeYear(year: number): void {
    this.activeYear = year;
    this.calculateDatesRange();
    this.createDatesList();
  }

  handleSelectRefObject(refObjectId: number): void {
    const refObjectIdIsNew = this.selectedRefObjectId !== refObjectId;
    this.selectedRefObjectId = refObjectId;

    if (refObjectId && refObjectIdIsNew) {
      this.getBuhaReview(refObjectId);
      this.createDatesList();
    }
  }

  getBuhaReview(refObjectId: number): void {
    // checking to prevent subsequent subscriptions for the current refObject
    if (!this.subscribedToRefObject.includes(refObjectId)) {
      this.subscribedToRefObject.push(refObjectId);

      this.store
        .select(getBalanceSheetTotalsByRefObjectId, refObjectId)
        .pipe(untilDestroyed(this))
        .pipe(filter((x) => !!x))
        .subscribe((data) => {
          this.utilsService.sortCategoryAccounts(data);
          this.accountCategories[refObjectId] = data.map((item) => ({
            ...item,
            displayName: item.categoryName,
          }));
        });

      this.store
        .select(getAccountTotalsByRefObjectId, refObjectId)
        .pipe(untilDestroyed(this))
        .pipe(filter((x) => !!x))
        .subscribe((data: AccountAmountsCalculation) => {
          const amountCalculations = data?.amountCalculations;
          [...amountCalculations].sort((a, b) => a.accountNumber - b.accountNumber);
          this.accountTotals[refObjectId] = amountCalculations.map((total) => ({
            ...total,
            displayName: total.accountName,
          }));
        });
    }
  }
}
