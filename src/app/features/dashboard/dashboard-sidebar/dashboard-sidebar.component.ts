import { Component, OnInit } from '@angular/core';
import { TaskStatus, routesList } from '@app/shared/constants';

import {
  DashboardSidebarWidgetInfo,
  SidebarCountedInformationUnits,
  SidebarUnpaidAmountsByBookingAccountType,
} from '@app/shared/models/dashboard.model';
import { State } from '@app/shared/models';
import { getIsLoadingRefreshAllConnections } from '@app/store/banks';
import { BankFacadeService } from '@app/shared/services/facade';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { isMyUserAdmin } from '@app/store/my-user';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { FetchDashboardSidebarInfo, selectDashboardSidebarInfo } from '@app/store/dashboard';

@UntilDestroy()
@Component({
  selector: 'do-dashboard-sidebar',
  templateUrl: './dashboard-sidebar.component.html',
  styleUrls: ['./dashboard-sidebar.component.scss'],
})
export class DashboardSidebarComponent implements OnInit {
  public routesList = routesList;

  public taskStatus = TaskStatus;

  public isRefreshAllConnectionsLoading$ = this.store.select(getIsLoadingRefreshAllConnections);

  public selectDashboardSidebarInfo$: Observable<DashboardSidebarWidgetInfo> =
    this.store.select(selectDashboardSidebarInfo);

  public countedInformationUnits: SidebarCountedInformationUnits = null;

  public unpaidAmountsByBookingAccountType: SidebarUnpaidAmountsByBookingAccountType = null;

  public bankAccountsBalanceSum = 0;

  public isUserAdmin$: Observable<boolean>;

  constructor(
    private store: Store<State>,
    private bankFacadeService: BankFacadeService,
  ) {}

  ngOnInit(): void {
    this.isUserAdmin$ = this.store.select(isMyUserAdmin);

    this.getDashboardSidebarInfo();
  }

  private getDashboardSidebarInfo(): void {
    this.store.dispatch(FetchDashboardSidebarInfo());

    this.selectDashboardSidebarInfo$
      .pipe(untilDestroyed(this))
      .subscribe((dashboardInfo: DashboardSidebarWidgetInfo) => {
        this.countedInformationUnits = dashboardInfo?.countedInformationUnits;
        this.unpaidAmountsByBookingAccountType = dashboardInfo?.unpaidAmountsByBookingAccountType;
        this.bankAccountsBalanceSum = dashboardInfo?.bankAccountsBalanceSum;
      });
  }

  public refreshAllBanksConnections(): void {
    this.bankFacadeService.refreshAllBanksConnections();
  }
}
