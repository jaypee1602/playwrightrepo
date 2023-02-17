import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'do-month-tab-panel',
  templateUrl: './month-tab-panel.component.html',
  styleUrls: ['./month-tab-panel.component.scss'],
})
export class MonthTabPanelComponent {
  dates: string[];

  public selectedIndex: number;

  @Input() set dateArray(data: Date[]) {
    this.dates = [
      ...new Set(data.map((x) => `${new Date(x).getFullYear()}-${new Date(x).getUTCMonth() + 1}`)),
    ];
    this.selectedIndex = this.dates.length - 1;
    this.selectDateTab.emit(this.dates[this.dates.length - 1]);
  }

  @Output() public selectDateTab = new EventEmitter<string>();

  public onTabChange(tabIndex: number): void {
    this.selectDateTab.emit(this.dates[tabIndex]);
  }
}
