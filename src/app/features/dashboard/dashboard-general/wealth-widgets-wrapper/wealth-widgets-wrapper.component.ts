import { Component, OnInit, signal, effect } from '@angular/core';
import { WealthWidget } from '@app/shared/models/wealth-widget.model';
import { DashboardApiService } from '@app/shared/services/api';
import { DndDropEvent } from 'ngx-drag-drop';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { RefObjectService } from '@app/shared/services/local';
import { MoveableWealthWidgetsService } from './moveable-wealth-widgets.service';
import { DashboardService } from '../../dashboard.service';
import { filter, Observable, pairwise } from 'rxjs';

@UntilDestroy()
@Component({
  selector: 'do-wealth-widgets-wrapper',
  templateUrl: './wealth-widgets-wrapper.component.html',
  styleUrls: ['./wealth-widgets-wrapper.component.scss'],
})
export class WealthWidgetsWrapperComponent implements OnInit {
  public wealthWidgets: WealthWidget[] = [];

  public hasRefObjects = signal<boolean>(false);

  get isEditMode(): Observable<boolean> {
    return this.dashboardService.editing$;
    // return this.moveableWealthWidgetsService.isWealthWidgetsEditMode;
  }

  constructor(
    private dashboardService: DashboardService,
    private dashboardApiService: DashboardApiService,
    private refObjectService: RefObjectService,
    private moveableWealthWidgetsService: MoveableWealthWidgetsService,
  ) {
    effect(() => {
      if (this.hasRefObjects()) {
        this.fetchWealthWidgets();
        this.moveableWealthWidgetsService.onSaveTrigger
          .pipe(untilDestroyed(this))
          .subscribe(() => this.saveLayout());
      }
    });
  }

  ngOnInit(): void {
    this.refObjectService.refObjects$.pipe(untilDestroyed(this)).subscribe((refObjects) => {
      this.hasRefObjects.set(refObjects.length > 0);
    });

    // listen to stop editing to save widgets
    this.listenStopEditing();
  }

  private listenStopEditing() {
    // save widgets when editing is stopped
    this.dashboardService.editing$
      .pipe(
        untilDestroyed(this),
        pairwise(),
        filter(([previous, current]) => previous === true && current === false),
      )
      .subscribe(async () => {
        this.saveLayout();
      });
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
