import { Component, OnInit } from '@angular/core';
import { StructureWidgetData } from '@app/shared/components/structure-widget/structure-widget.component';

@Component({
  selector: 'do-ref-object-earn-widget',
  templateUrl: './ref-object-earn-widget.component.html',
})
export class RefObjectEarnWidgetComponent implements OnInit {
  public earnWidgeData: StructureWidgetData;

  public ngOnInit(): void {
    this.earnWidgeData = {
      amount: 68000000,
      categories: { income: 200000000, gross_profit: 200000000, EBIT: 200000000 },
    };
  }
}
