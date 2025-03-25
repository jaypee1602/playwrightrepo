import { Component, OnInit } from '@angular/core';
import { RefObjectService } from '@app/shared/services/local';
import { StructureWidgetData } from '@app/shared/components/structure-widget/structure-widget.component';
import { map, Observable } from 'rxjs';

// TODO: Move to graphql

@Component({
  selector: 'do-ref-object-earn-widget',
  templateUrl: './ref-object-earn-widget.component.html',
})
export class RefObjectEarnWidgetComponent implements OnInit {
  public isEarnWidgetLoading$: Observable<boolean>;

  public earnWidgeData$: Observable<StructureWidgetData>;

  constructor(private refObjectService: RefObjectService) { }

  public ngOnInit(): void {
    this.isEarnWidgetLoading$ = this.refObjectService.getRefObjectErningsAmountsCalculationLoading();
    this.earnWidgeData$ = this.refObjectService.getRefObjectErningsAmountsCalculation().pipe(
      map((erningsAmounts) => ({
        categories: erningsAmounts?.earningsTable,
        winAmount: erningsAmounts?.winAmount,
      })),
    );
  }
}
