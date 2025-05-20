import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { routesList } from '@app/shared/constants';
import {
  AccountAmountsCalculation,
  AccountTotalsDescriptor,
  State,
  TotalsDescriptor,
} from '@app/shared/models';
import { BpaMonths } from '@app/shared/models/bpa.model';
import { BalanceSheet, BuhaAccountTypes, SusaModel } from '@app/shared/models/buha.model';
import { BpaGraphqlService } from '@app/shared/services/graphql/bpa.graphql.service';
import { UtilsService } from '@app/shared/services/local';
import {
  RefObjActions,
  getAccountTotalsByRefObjectId,
  getAccountsTotalsLoading,
  getBalanceSheetItemsLoading,
  getBalanceSheetTotalsByRefObjectId,
} from '@app/store/entities/refObjects';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Dictionary } from '@ngrx/entity';
import { Store } from '@ngrx/store';
import { RRule } from 'rrule';
import { combineLatest } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { BusinessPerformanceApiService } from '@app/shared/services/api';
import { saveAs } from 'file-saver';
import { BuhaReviewService } from '@app/features/accounting/buha-review/buha-review.service';

@UntilDestroy()
@Component({
  selector: 'do-buha-review',
  templateUrl: './buha-review.component.html',
  styleUrls: ['./buha-review.component.scss'],
})
export class BuhaReviewComponent implements OnInit {
  displayedAccountCategoriesGuv: TotalsDescriptor[];

  displayedAccountCategoriesBalance: BalanceSheet[];

  accountCategoriesGuv: Dictionary<TotalsDescriptor[]> = {};

  accountCategoriesBalance: Dictionary<any[]> = {};

  accountTotals: Dictionary<AccountTotalsDescriptor[]> = {};

  datesList: {
    startDate: string;
    endDate: string;
    monthKey: string;
  }[] = [];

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

  public routesList = routesList;

  public buhaAccountTypes = BuhaAccountTypes;

  public bpaData = signal<BpaMonths[]>([]);

  public susaData = signal<SusaModel>(undefined);

  get activeRouteParam(): string {
    return this.activatedRoute.snapshot.paramMap.get('accountType');
  }

  constructor(
    private store: Store<State>,
    private utilsService: UtilsService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private bpaGraphqlService: BpaGraphqlService,
    private buhaReviewService: BuhaReviewService,
    private businessPerformanceApiService: BusinessPerformanceApiService,
  ) {
    this.calculateDatesRange();
  }

  ngOnInit(): void {
    this.fetchDataOnRouteChange();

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

  private fetchDataOnRouteChange(): void {
    this.router.events
      .pipe(
        untilDestroyed(this),
        filter((event) => event instanceof NavigationEnd),
      )
      .subscribe(() => {
        this.calculateDatesRange();
        this.createDatesList();
        if (this.activeRouteParam === routesList.bpa) {
          this.fetchBpaData();
        } else if (this.activeRouteParam === routesList.susa) {
          this.fetchSusaData();
        } else if (this.activeRouteParam === routesList.debitors) {
          this.fetchPartnerAccounting(false);
        } else if (this.activeRouteParam === routesList.creditors) {
          this.fetchPartnerAccounting(true);
        } else {
          this.createDatesList();
        }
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

    if (this.activeRouteParam === routesList.bpa) {
      this.fetchBpaData();
    } else if (this.activeRouteParam === routesList.susa) {
      this.fetchSusaData();
    } else if (this.activeRouteParam === routesList.debitors) {
      this.fetchPartnerAccounting(false);
    } else if (this.activeRouteParam === routesList.creditors) {
      this.fetchPartnerAccounting(true);
    } else if (this.activeRouteParam === routesList.balanceSheet) {
      this.fetchBalanceSheet();
    } else {
      this.fetchTotalsForDateList();
    }
  }

  private fetchBpaData(): void {
    this.bpaGraphqlService
      .getBpa(this.selectedRefObjectId, this.activeYear)
      .pipe(untilDestroyed(this))
      .subscribe({
        next: (value) => {
          this.bpaData.set(value);
        },
        error: () => {
          this.bpaData.set([]);
        },
      });
  }
  private fetchBalanceSheet() {
    this.buhaReviewService
      .getBalanceSheet(this.selectedRefObjectId, this.activeYear)
      .pipe(untilDestroyed(this))
      .subscribe((data) => {
        this.utilsService.sortCategoryAccounts(data?.categories);
        this.accountCategoriesBalance[this.selectedRefObjectId] = data?.categories;
      });
  }

  private fetchSusaData(): void {
    this.buhaReviewService
      .getSusa(this.selectedRefObjectId, this.activeYear)
      .pipe(untilDestroyed(this))
      .subscribe({
        next: (value) => {
          this.susaData.set(value);
        },
        error: () => {
          this.susaData.set(undefined);
        },
      });
  }

  private fetchPartnerAccounting(creditor = true): void {
    this.buhaReviewService
      .getPartnerAccounting(this.selectedRefObjectId, this.activeYear, creditor)
      .pipe(untilDestroyed(this))
      .subscribe({
        next: (value) => {
          this.susaData.set(value);
        },
        error: () => {
          this.susaData.set(undefined);
        },
      });
  }

  fetchTotalsForDateList(): void {
    const queueObject = {
      ...this.datesRange,
      refObjectId: this.selectedRefObjectId,
      accountType: this.getActiveAccountTypeForDataFetching(),
    };

    if (this.activeRouteParam === routesList.guv || this.activeRouteParam === routesList.balanceSheet) {
      this.store.dispatch(RefObjActions.loadAccountCategories(queueObject));
      this.fetchBalanceSheet();
    } else {
      this.store.dispatch(RefObjActions.loadBookingAccountsTotals(queueObject));
    }
  }

  private getActiveAccountTypeForDataFetching(): string {
    if (this.activeRouteParam === routesList.balanceSheet) {
      return BuhaAccountTypes.GUV.toUpperCase();
    }

    return (
      this.activatedRoute.snapshot.paramMap.get('accountType')?.toUpperCase() ||
      this.buhaAccountTypes.SUSA.toUpperCase()
    );
  }

  private setAccountCategoriesValues(data: TotalsDescriptor[], refObjectId: number): void {
    const accountCategories: Dictionary<TotalsDescriptor[]> = {};
    accountCategories[refObjectId] = data.map((item) => ({
      ...item,
      displayName: item.categoryName,
    }));
    this.accountCategoriesGuv[refObjectId] = accountCategories[refObjectId].filter(
      (account) => account.categoryName.toLowerCase() === BuhaAccountTypes.GUV.toLowerCase(),
    );
    this.accountCategoriesBalance[refObjectId] = accountCategories[refObjectId].filter(
      (account) => account.categoryName.toLowerCase() !== BuhaAccountTypes.GUV.toLowerCase(),
    );
    console.warn('balance sheet', accountCategories[refObjectId]);
  }

  private calculateDatesRange() {
    this.startDate = this.utilsService.startOfYear(this.utilsService.yearNumberToDate(this.activeYear));
    const isSusa =
      this.activeRouteParam === routesList.susa ||
      this.activeRouteParam === routesList.creditors ||
      this.activeRouteParam === routesList.debitors;
    const isCurrentYear = this.activeYear === this.currentYear;
    // for susa tab we show all month with value
    if (isSusa || !isCurrentYear) {
      this.endDate = this.utilsService.dateToEndOfYear(this.utilsService.yearNumberToDate(this.activeYear));
    } else {
      this.endDate = this.utilsService.today();
    }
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

      this.fetchBalanceSheet();

      this.store
        .select(getBalanceSheetTotalsByRefObjectId(refObjectId))
        .pipe(untilDestroyed(this))
        .pipe(filter((x) => !!x))
        .subscribe((data) => {
          // console.warn('data', data);
          // this.utilsService.sortCategoryAccounts(data);
          // this.setAccountCategoriesValues(data, refObjectId);
        });

      this.store
        .select(getAccountTotalsByRefObjectId(refObjectId))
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

  download() {
    this.businessPerformanceApiService
      .downloadBWAPDF(this.selectedRefObjectId, this.activeYear)
      .subscribe((data) => {
        const fileName = data.headers.get('content-disposition').split('filename=')[1];
        saveAs(data.body, fileName);
      });
  }
}
