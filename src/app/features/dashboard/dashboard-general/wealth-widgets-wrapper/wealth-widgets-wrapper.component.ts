import { Component, OnInit } from '@angular/core';
import { WealthWidget } from '@app/shared/models/wealth-widget.model';
import { DashboardApiService } from '@app/shared/services/api';
import { DndDropEvent } from 'ngx-drag-drop';
import { untilDestroyed } from '@ngneat/until-destroy';
import { MoveableWealthWidgetsService } from './moveable-wealth-widgets.service';

@Component({
  selector: 'do-wealth-widgets-wrapper',
  templateUrl: './wealth-widgets-wrapper.component.html',
  styleUrls: ['./wealth-widgets-wrapper.component.scss'],
})
export class WealthWidgetsWrapperComponent implements OnInit {
  public wealthWidgets: WealthWidget[] = [];

  get isEditMode(): boolean {
    return this.moveableWealthWidgetsService.isWealthWidgetsEditMode;
  }

  constructor(
    private dashboardApiService: DashboardApiService,
    private moveableWealthWidgetsService: MoveableWealthWidgetsService,
  ) {}

  ngOnInit(): void {
    this.fetchWealthWidgets();
    this.moveableWealthWidgetsService.onSaveTrigger
      .pipe(untilDestroyed(this))
      .subscribe(() => this.saveLayout());
  }

  private fetchWealthWidgets(): void {
    this.dashboardApiService.getWealthWidgets().valueChanges.subscribe((response) => {
      this.wealthWidgets = response.data.wealthWidgets;
      this.subscribeToWealthWidgetsOrder();
    });
  }

  private subscribeToWealthWidgetsOrder(): void {
    this.moveableWealthWidgetsService.wealthWidgetsOrder$.pipe(untilDestroyed(this)).subscribe((order) => {
      this.updateWealthWidgetsOrder(order);
    });
  }

  private updateWealthWidgetsOrder(order: number[]): void {
    if (order.length === 0) {
      const widgetOrder = this.wealthWidgets.map((widget) => widget.unit.id);
      this.moveableWealthWidgetsService.setWealthWidgetsOrder(widgetOrder.map((id) => parseInt(id, 10)));
    } else {
      const orderedWidgets = order.map((id) =>
        this.wealthWidgets.find((widget) => parseInt(widget.unit.id, 10) === id),
      );
      this.wealthWidgets = orderedWidgets.filter((widget) => widget !== undefined);
      const widgetOrder = order.map((id) => id.toString());
      this.dashboardApiService.setWealthWidgetOrder(widgetOrder);
    }
  }

  public onDrop(event: DndDropEvent): void {
    const index = event.index > -1 ? event.index : this.wealthWidgets.length;
    this.wealthWidgets = [
      ...this.wealthWidgets.slice(0, index),
      event.data,
      ...this.wealthWidgets.slice(index),
    ];
  }

  public saveLayout(): void {
    const widgetOrder = this.wealthWidgets.map((widget) => widget.unit.id);
    this.dashboardApiService.setWealthWidgetOrder(widgetOrder).subscribe(() => {
      this.moveableWealthWidgetsService.setWealthWidgetsOrder(widgetOrder.map((id) => parseInt(id, 10)));
    });
  }

  public onDragged(item: WealthWidget): void {
    this.wealthWidgets = this.wealthWidgets.filter((widget) => widget !== item);
  }
}
