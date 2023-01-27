import { Component, OnInit } from '@angular/core';
import { StructureWidgetData } from '@app/shared/components/structure-widget/structure-widget.component';

@Component({
  selector: 'do-assets-structure-widget',
  templateUrl: './assets-structure-widget.component.html',
})
export class AssetsStructureWidgeDataComponent implements OnInit {
  public assetsStructureWidgeData: StructureWidgetData;

  public ngOnInit(): void {
    this.assetsStructureWidgeData = {
      amount: 90000000,
      categories: {
        investment: 150000000,
        receivables: 50000000,
        bankBalance: 15000000,
        debtLongTerm: 90000000,
        debtShortTerm: 35000000,
      },
    };
  }
}
