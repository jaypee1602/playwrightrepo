import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { RefObject, UserSettings } from '@app/shared/models';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { MatDialog } from '@angular/material/dialog';
import { DndDropEvent } from 'ngx-drag-drop';
import { ResizeEvent } from 'angular-resizable-element';

import { polyfill } from 'mobile-drag-drop';
// optional import of scroll behaviour
import { scrollBehaviourDragImageTranslateOverride } from 'mobile-drag-drop/scroll-behaviour';
import { UtilsService, RefObjectService } from '@app/shared/services/local';
import * as MyUserActions from '@app/core/store/my-user/my-user.actions';
import { getMyUserSettingsIsLoading, getMyUserSettings } from '@app/core/store/my-user/my-user.selectors';
import * as actions from '@app/features/dashboard/dashboard.actions';
import { WIDGETS_LIST_OLD } from '@app/shared/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { WidgetDescriptor } from './@types/widget-descriptor.model';
import { AddWidgetsDialogComponent } from './add-widgets-dialog/add-widgets-dialog.component';

@UntilDestroy()
@Component({
  selector: 'do-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class OldDashboardComponent {
  userSettingsIsLoading$: Observable<boolean>;

  refObjects: RefObject[];

  widgetsList: WidgetDescriptor[] = [];

  private defaultWidgetsList = WIDGETS_LIST_OLD;

  private userSettings: UserSettings = null;

  layout = {
    container: 'row',
    list: 'row',
    dndHorizontal: true,
  };

  isEditMode = false;

  animationEnds = false;

  lastResizeDifference = 0;

  removedWidgets = [];

  constructor(
    private store: Store<State>,
    private utilsService: UtilsService,
    private dialog: MatDialog,
    private refObjectService: RefObjectService,
  ) {
    this.userSettingsIsLoading$ = this.store.select(getMyUserSettingsIsLoading);

    this.refObjects = this.refObjectService.refObjects;
    this.batchTotalAmountAccounts(this.refObjects);

    this.store
      .select(getMyUserSettings)
      .pipe(untilDestroyed(this))
      .subscribe((userSettings) => {
        if (!userSettings) {
          return;
        }
        if (userSettings.widgets.length) {
          this.widgetsList = [...userSettings.widgets]
            .sort((a, b) => a.orderIndex - b.orderIndex)
            .map(({ width, type }) => ({ width, type }));
          this.getRemovedWidgets();
        } else {
          this.widgetsList = [...this.defaultWidgetsList];
          this.removedWidgets = [];
        }
        this.userSettings = userSettings;
      });
    this.store.dispatch(MyUserActions.MyUserSettingsLoad());

    // DnD mobile support
    polyfill({
      // use this to make use of the scroll behavior
      dragImageTranslateOverride: scrollBehaviourDragImageTranslateOverride,
    });

    // workaround to make scroll prevent work in iOS Safari > 10
    try {
      window.addEventListener('touchmove', () => {}, { passive: false });
    } catch (e) {} // eslint-disable-line
  }

  batchTotalAmountAccounts(refObjects: RefObject[]): void {
    if (refObjects && refObjects.length) {
      const refObjectIds = refObjects.map((item) => item.id);
      const startOfTheYear = this.utilsService.startOfYear();
      const startDate = this.utilsService.dateToISODate(startOfTheYear);
      this.store.dispatch(
        actions.BatchTotalAmountAccounts({
          refObjectIds,
          startDate,
          endDate: null,
          provideMonthAmounts: false,
        }),
      );
    }
  }

  saveLayout(): void {
    this.animationEnds = true;
    this.isEditMode = false;
    const userSettings = {
      ...this.userSettings,
      widgets: this.widgetsList.map(({ width, type }, index) => ({
        width,
        type,
        orderIndex: index,
      })),
    };
    this.store.dispatch(MyUserActions.MyUserSettingsUpdate({ userSettings }));
    setTimeout(() => {
      this.animationEnds = false;
    }, 1000);
  }

  private calculateDifference(event: ResizeEvent): number {
    const base = event.edges.right !== undefined ? Number(event.edges.right) : -event.edges.left;
    if (!base) {
      return 0;
    }
    // eslint-disable-next-line no-nested-ternary
    return this.lastResizeDifference > -1
      ? base > -1
        ? base - this.lastResizeDifference
        : base
      : base > -1
      ? base
      : base - this.lastResizeDifference;
  }

  validateResize(event: ResizeEvent, type: string): boolean {
    const listElement = this.widgetsList.find((item) => item.type === type);
    const difference = this.calculateDifference(event);

    if (difference > 50 && listElement.width < 3) {
      listElement.width += 1;
      this.lastResizeDifference = Number(difference);
    } else if (difference < -49 && listElement.width > 1) {
      listElement.width -= 1;
      this.lastResizeDifference = Number(difference);
    }
    return false;
  }

  onResizeEnd(event: ResizeEvent): void {
    this.lastResizeDifference = 0;
  }

  makeValidateResize =
    (type: string) =>
    (event: ResizeEvent): boolean =>
      this.validateResize(event, type);

  // DnD section
  onDragged(item: WidgetDescriptor): void {
    const index = this.widgetsList.indexOf(item);
    this.widgetsList.splice(index, 1);
  }

  onDrop(event: DndDropEvent): void {
    const index = event.index > -1 ? event.index : this.widgetsList.length;
    this.widgetsList.splice(index, 0, event.data);
  }

  onRemoveWidget(type: string): void {
    this.widgetsList = this.widgetsList.filter((item) => item.type !== type);
    this.getRemovedWidgets();
  }

  addWidget(): void {
    const dialogRef = this.dialog.open(AddWidgetsDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
      data: this.removedWidgets,
    });

    dialogRef.componentInstance.selectWidgets.pipe(untilDestroyed(this)).subscribe((addedWidgets) => {
      this.widgetsList.push(...addedWidgets);
      this.getRemovedWidgets();
    });
  }

  getRemovedWidgets(): void {
    this.removedWidgets = this.defaultWidgetsList.filter(
      (item) => !this.widgetsList.map((widget) => widget.type).includes(item.type),
    );
  }
}
