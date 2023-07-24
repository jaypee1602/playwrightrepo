import { Component, OnInit } from '@angular/core';
import { RefObjectService } from '@app/shared/services/local';
import { AmountChartData } from '@app/shared/components/dashboard-chart-widget/dashboard-chart-widget.component';
import { Observable } from 'rxjs';

@Component({
  selector: 'do-balance-widget',
  templateUrl: './balance-widget.component.html',
  styleUrls: ['./balance-widget.component.scss'],
})
export class BalanceWidgetComponent implements OnInit {
  public isRefObjectAmountLoading$: Observable<boolean>;

  public refObjectWinAmount$: Observable<AmountChartData>;

  public refObjectCostAmount$: Observable<AmountChartData>;

  public refObjectRevenueAmount$: Observable<AmountChartData>;

  constructor(private refObjectService: RefObjectService) {}

  public ngOnInit(): void {
    this.refObjectWinAmount$ = this.refObjectService.getRefObjectWinAmount();
    this.refObjectCostAmount$ = this.refObjectService.getRefObjectCostAmount();
    this.refObjectRevenueAmount$ = this.refObjectService.getRefObjectRevenueAmount();
    this.isRefObjectAmountLoading$ = this.refObjectService.getRefObjectsAmountsCalculationLoading();
  }
}
