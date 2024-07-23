import { ChangeDetectorRef, Component, ElementRef, OnInit, Renderer2 } from '@angular/core';
import { WealthWidget } from '@app/shared/models/wealth-widget.model';
import { DashboardApiService } from '@app/shared/services/api';
import { DndDropEvent } from 'ngx-drag-drop';
import { untilDestroyed } from '@ngneat/until-destroy';
import { MoveableWidgetsService } from '../../dashboard-ref-object/moveable-widgets/moveable-widgets.service';

@Component({
  selector: 'do-wealth-widgets-wrapper',
  templateUrl: './wealth-widgets-wrapper.component.html',
  styleUrls: ['./wealth-widgets-wrapper.component.scss'],
})
export class WealthWidgetsWrapperComponent implements OnInit {
  public wealthWidgets: WealthWidget[] = [];

  get isEditMode(): boolean {
    return this.moveableWidgetsService.isWealthWidgetsEditMode;
  }

  constructor(
    private dashboardApiService: DashboardApiService,
    private moveableWidgetsService: MoveableWidgetsService,
    private cdr: ChangeDetectorRef,
    private renderer: Renderer2,
    private el: ElementRef,
  ) {}

  ngOnInit(): void {
    this.fetchWealthWidgets();
    this.moveableWidgetsService.onSaveTrigger.pipe(untilDestroyed(this)).subscribe(() => this.saveLayout());
  }

  private fetchWealthWidgets(): void {
    this.moveableWidgetsService.wealthWidgetsOrder$.pipe(untilDestroyed(this)).subscribe((order) => {
      this.dashboardApiService.getWealthWidgets().valueChanges.subscribe((response) => {
        this.wealthWidgets = response.data.wealthWidgets;
        if (order.length === 0) {
          const widgetOrder = this.wealthWidgets.map((widget) => widget.unit.id);
          this.dashboardApiService.setWealthWidgetOrder(widgetOrder);
          this.moveableWidgetsService.setWealthWidgetsOrder(widgetOrder.map((id) => parseInt(id, 10)));
        } else {
          const widgetOrder = order.map((id) => id.toString());
          this.dashboardApiService.setWealthWidgetOrder(widgetOrder);
        }
      });
    });
  }

  private reapplyWiggleEffect(widgetId: string): void {
    this.cdr.detectChanges();
    setTimeout(() => {
      const element = this.el.nativeElement.querySelector(`#widget-${widgetId}`);
      if (this.isEditMode) {
        this.renderer.addClass(element, 'wiggle');
      } else {
        this.renderer.removeClass(element, 'wiggle');
      }
    }, 0);
  }

  public onDrop(event: DndDropEvent): void {
    const index = event.index > -1 ? event.index : this.wealthWidgets.length;
    this.wealthWidgets = [
      ...this.wealthWidgets.slice(0, index),
      event.data,
      ...this.wealthWidgets.slice(index),
    ];
    this.reapplyWiggleEffect(event.data.unit.id);
  }

  public saveLayout(): void {
    const widgetOrder = this.wealthWidgets.map((widget) => widget.unit.id);

    this.dashboardApiService.setWealthWidgetOrder(widgetOrder).subscribe(() => {
      this.dashboardApiService.getWealthWidgets();
    });
    this.moveableWidgetsService.setWealthWidgetsOrder(widgetOrder.map((id) => parseInt(id, 10)));
  }

  public onDragged(item: WealthWidget): void {
    this.wealthWidgets = this.wealthWidgets.filter((widget) => widget !== item);
  }
}
