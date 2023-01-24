import { KeyValue } from '@angular/common';
import { Component, Input } from '@angular/core';

export interface StructureWidgetData {
  amount: number;
  categories: {
    [key: string]: number;
  };
}

@Component({
  selector: 'do-structure-widget',
  templateUrl: './structure-widget.component.html',
  styleUrls: ['./structure-widget.component.scss'],
})
export class StructureWidgetComponent {
  @Input() public title: string;

  @Input() public subTitle: string;

  @Input() public structureWidgetData: StructureWidgetData;

  public sortCategories = (value: KeyValue<number, string>): number => {
    return 0;
  };
}
