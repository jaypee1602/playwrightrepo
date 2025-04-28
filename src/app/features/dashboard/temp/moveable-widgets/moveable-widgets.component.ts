import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { WIDGETS_LIST } from '@app/shared/constants';
import { UserSettings, State } from '@app/shared/models';
import * as MyUserActions from '@app/store/my-user/my-user.actions';
import { getMyUserSettings } from '@app/store/my-user/my-user.selectors';
import { WidgetDescriptor } from '@app/shared/models/widget-descriptor.model';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { polyfill } from 'mobile-drag-drop';
import { scrollBehaviourDragImageTranslateOverride } from 'mobile-drag-drop/scroll-behaviour';
import { DndDropEvent } from 'ngx-drag-drop';
import { AddWidgetsDialogComponent } from './add-widgets-dialog/add-widgets-dialog.component';
import { MoveableWidgetsService } from './moveable-widgets.service';
import { ActivatedRoute } from '@angular/router';

@UntilDestroy()
@Component({
  selector: 'do-moveable-widgets',
  templateUrl: './moveable-widgets.component.html',
  styleUrls: ['./moveable-widgets.component.scss'],
})
export class MoveableWidgetsComponent {
  widgetsList: WidgetDescriptor[] = [];

  private defaultWidgetsList = WIDGETS_LIST;

  private userSettings: UserSettings = null;

  layout = {
    container: 'row',
    list: 'row',
    dndHorizontal: true,
  };

  get isEditMode(): boolean {
    return this.moveableWidgetsService.isEditMode;
  }

  animationEnds = false;

  unitId: number;

  constructor(
    private store: Store<State>,
    private dialog: MatDialog,
    private moveableWidgetsService: MoveableWidgetsService,
    private activatedRoute: ActivatedRoute,
  ) {
    this.activatedRoute.paramMap.pipe(untilDestroyed(this)).subscribe((params) => {
      this.unitId = +params.get('id');
    });

    this.moveableWidgetsService.onSaveTrigger.pipe(untilDestroyed(this)).subscribe(() => this.saveLayout());

    this.moveableWidgetsService.onRemovedWidgetsTrigger
      .pipe(untilDestroyed(this))
      .subscribe(() => this.addWidget());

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
          this.moveableWidgetsService.removedWidgets = [];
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
      // eslint-disable-next-line @typescript-eslint/no-empty-function
      window.addEventListener('touchmove', () => {}, { passive: false });
    } catch (e) { } // eslint-disable-line
  }

  private saveLayout(): void {
    this.animationEnds = true;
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

  private addWidget(): void {
    const dialogRef = this.dialog.open(AddWidgetsDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
      data: this.moveableWidgetsService.removedWidgets,
    });
    dialogRef.componentInstance.selectWidgets.pipe(untilDestroyed(this)).subscribe((addedWidgets) => {
      this.widgetsList.push(...addedWidgets);
      this.getRemovedWidgets();
    });
  }

  private getRemovedWidgets(): void {
    this.moveableWidgetsService.removedWidgets = this.defaultWidgetsList.filter(
      (item) => !this.widgetsList.map((widget) => widget.type).includes(item.type),
    );
  }
}
