import { Component, OnInit } from '@angular/core';
import { WealthWidget } from '@app/shared/models/wealth-widget.model';
import { DashboardApiService } from '@app/shared/services/api';
import { Observable, map } from 'rxjs';

@Component({
  selector: 'do-wealth-widgets-wrapper',
  templateUrl: './wealth-widgets-wrapper.component.html',
  styleUrls: ['./wealth-widgets-wrapper.component.scss'],
})
export class WealthWidgetsWrapperComponent implements OnInit {
  public wealthWidgets$: Observable<WealthWidget[]> = this.dashboardApiService
    .getWealthWidgets()
    .valueChanges.pipe(map((response) => response.data.wealthWidgets));

  constructor(private dashboardApiService: DashboardApiService) {}

  ngOnInit(): void {
    this.fetchWealthWidgets();
  }

  private fetchWealthWidgets(): void {
    this.dashboardApiService.getWealthWidgets().refetch();
  }
}
