import { Component, OnInit } from '@angular/core';
import { RefObjectService } from '@app/shared/services/local';
import { StructureWidgetData } from '@app/shared/components/structure-widget/structure-widget.component';
import { map, Observable } from 'rxjs';

// TODO: Move to graphql
@Component({
  selector: 'do-assets-structure-widget',
  templateUrl: './assets-structure-widget.component.html',
})
export class AssetsStructureWidgeDataComponent implements OnInit {
  public assetsStructureWidgeData: StructureWidgetData;

  public isAssetsWidgetLoading$: Observable<boolean>;

  public assetsStructureWidgeData$: Observable<StructureWidgetData>;

  constructor(private refObjectService: RefObjectService) {}

  public ngOnInit(): void {
    this.isAssetsWidgetLoading$ = this.refObjectService.getRefObjectAssetsAmountsCalculationLoading();
    this.assetsStructureWidgeData$ = this.refObjectService.getRefObjectAssetsAmountsCalculation().pipe(
      map((assetsAmounts) => ({
        categories: assetsAmounts?.assetsAmountsTable,
        winAmount: assetsAmounts?.ownAssetsAmount,
      })),
    );
  }
}
