import { KeyValue } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { UtilsService } from '@app/core/services';

export interface StructureWidgetData {
  winAmount: number;
  categories: {
    [key: string]: number;
  };
}

@Component({
  selector: 'do-structure-widget',
  templateUrl: './structure-widget.component.html',
  styleUrls: ['./structure-widget.component.scss'],
})
export class StructureWidgetComponent implements OnInit {
  @Input() public title: string;

  @Input() public subTitle: string;

  @Input() public isLoading: boolean;

  @Input() public structureWidgetData: StructureWidgetData;

  public startDate: string;

  constructor(private utilsService: UtilsService) {}

  public ngOnInit(): void {
    this.startDate = this.utilsService.dateToStringOfYearAndMonthAndDay(this.utilsService.startOfYear());
  }

  public sortCategories = (value: KeyValue<number, string>): number => {
    return 0;
  };
}
