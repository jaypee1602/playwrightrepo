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
      winAmount: 0,
      categories: {},
    };
  }
}
