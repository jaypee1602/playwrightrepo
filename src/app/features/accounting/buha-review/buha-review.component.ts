import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { State } from '@app/shared/models';
import { BpaMonths } from '@app/shared/models/bpa.model';
import { BalanceSheetCategory, BuhaAccountTypes, SusaModel } from '@app/shared/models/buha.model';
import { BpaGraphqlService } from '@app/shared/services/graphql/bpa.graphql.service';
import { UtilsService } from '@app/shared/services/local';
import { RefObjActions } from '@app/store/entities/refObjects';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { RRule } from 'rrule';
import { filter } from 'rxjs/operators';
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
  displayedAccountCategoriesGuv: BalanceSheetCategory[];

  displayedAccountCategoriesBalance: BalanceSheetCategory[];

  accountCategoriesGuv: BalanceSheetCategory[] = [];

  accountCategoriesBalance: BalanceSheetCategory[] = [];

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
  }

  private fetchDataOnRouteChange(): void {
    this.router.events
      .pipe(
        untilDestroyed(this),
        filter((event) => event instanceof NavigationEnd),
      )
      .subscribe(() => {
        this.isLoading = true;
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
    this.isLoading = true;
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
    } else if (this.activeRouteParam === routesList.guv) {
      this.fetchProfitAndLoss();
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
          this.isLoading = false;
          this.bpaData.set(value);
        },
        error: () => {
          this.isLoading = false;
          this.bpaData.set([]);
        },
      });
  }

  private fetchBalanceSheet() {
    this.buhaReviewService
      .getBalanceSheet(this.selectedRefObjectId, this.activeYear)
      .pipe(untilDestroyed(this))
      .subscribe({
        next: (data) => {
          this.isLoading = false;
          this.utilsService.sortCategoryAccounts(data?.categories);
          this.accountCategoriesBalance = data.categories;
        },
        error: () => {
          this.isLoading = false;
          this.accountCategoriesBalance = [];
        },
      });
  }

  private fetchProfitAndLoss() {
    this.buhaReviewService
      .getProfitAndLoss(this.selectedRefObjectId, this.activeYear)
      .pipe(untilDestroyed(this))
      .subscribe({
        next: (data) => {
          this.isLoading = false;
          this.utilsService.sortCategoryAccounts(data?.categories);
          this.accountCategoriesGuv = data.categories;
        },
        error: () => {
          this.isLoading = false;
          this.accountCategoriesGuv = [];
        },
      });
  }

  private fetchSusaData(): void {
    this.buhaReviewService
      .getSusa(this.selectedRefObjectId, this.activeYear)
      .pipe(untilDestroyed(this))
      .subscribe({
        next: (value) => {
          this.isLoading = false;
          this.susaData.set(value);
        },
        error: () => {
          this.isLoading = false;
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
          this.isLoading = false;
          this.susaData.set(value);
        },
        error: () => {
          this.isLoading = false;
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

    if (this.activeRouteParam === routesList.balanceSheet) {
      this.isLoading = true;
      this.store.dispatch(RefObjActions.loadAccountCategories(queueObject));
      this.fetchBalanceSheet();
    } else if (this.activeRouteParam === routesList.guv) {
      this.isLoading = true;
      this.fetchProfitAndLoss();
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
      this.isLoading = true;
      if (this.activeRouteParam === routesList.balanceSheet) {
        this.fetchBalanceSheet();
      } else if (this.activeRouteParam === routesList.guv) {
        this.fetchProfitAndLoss();
      }
      this.createDatesList();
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
