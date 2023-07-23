import { Component, OnInit } from '@angular/core';
import { TaskStatus, routesList } from '@app/shared/constants';

import {
  DashboardSidebarWidgetInfo,
  SidebarCountedInformationUnits,
  SidebarUnpaidAmountsByBookingAccountType,
} from '@app/shared/models/dashboard.model';
import { State } from '@app/core/store';
import { getIsLoadingRefreshAllConnections } from '@app/features/settings/payments';
import { BankFacadeService } from '@app/features/settings/payments/services/bank/bank-facade.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { FetchDashboardSidebarInfo } from '../dashboard-state';
import { selectDashboardSidebarInfo } from '../dashboard-state/dashboard.selectors';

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

  constructor(private store: Store<State>, private bankFacadeService: BankFacadeService) {}

  ngOnInit(): void {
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
