import { Component, OnInit } from '@angular/core';
import { RefObjectService } from '@app/shared/services/local';
import { AmountChartData } from '@app/shared/components/dashboard-chart-widget/dashboard-chart-widget.component';
import { Observable } from 'rxjs';

@Component({
  selector: 'do-top-chart',
  templateUrl: './top-chart.component.html',
  styleUrls: ['./top-chart.component.scss'],
})
export class TopChartComponent implements OnInit {
  public isRefObjectsWinAmountsLoading$: Observable<boolean>;

  public refObjectsWinAmounts$: Observable<AmountChartData[]>;

  constructor(private refObjectService: RefObjectService) {}

  public ngOnInit(): void {
    this.refObjectsWinAmounts$ = this.refObjectService.getrefObjectsWinAmounts();
    this.isRefObjectsWinAmountsLoading$ = this.refObjectService.getRefObjectsAmountsCalculationLoading();
  }
}
