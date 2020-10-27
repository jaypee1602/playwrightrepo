import {Component, OnDestroy, OnInit} from '@angular/core';
import {Observable, Subscription} from 'rxjs';
import {UserSettings} from '@app/core/models';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {distinctUntilChanged} from 'rxjs/operators';
import {MatDialog} from '@angular/material';
import {getRefObjectsAll} from '@app/core/entities';
import {DndDropEvent} from 'ngx-drag-drop';
import {ResizeEvent} from 'angular-resizable-element';

import {polyfill} from 'mobile-drag-drop';
// optional import of scroll behaviour
import {scrollBehaviourDragImageTranslateOverride} from 'mobile-drag-drop/scroll-behaviour';
import {AddWidgetsDialogComponent} from './add-widgets-dialog/add-widgets-dialog.component';
import {UtilsService} from '@app/core/services';
import * as UserActions from '@app/core/store/user/user.actions';
import {getUserSettingsIsLoading, getUserSettings} from '@app/core/store/user/user.selectors';
import * as actions from '@app/features/dashboard/dashboard.actions';
import {WIDGETS_LIST} from '@app/constants';
import {OAuthService} from 'angular-oauth2-oidc';
import * as AuthActions from '@app/core/store/auth/auth.actions';

declare interface WidgetDescriptor {
  type: string;
  width: number;
  orderIndex?: number;
}

@Component({
  selector: 'do-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit, OnDestroy {

  userSettingsIsLoading$: Observable<boolean>;
  refObjects: any;

  widgetsList: WidgetDescriptor[] = [];

  private defaultWidgetsList = WIDGETS_LIST;

  private userSettings: UserSettings = null;

  layout = {
    container: 'row',
    list: 'row',
    dndHorizontal: true
  };

  isEditMode = false;
  animationEnds = false;
  lastResizeDifference = 0;

  removedWidgets = [];

  private subscription: Subscription = new Subscription();

  constructor(
    private store: Store<State>,
    private utilsService: UtilsService,
    private dialog: MatDialog,
    private oauthService: OAuthService
  ) {
    this.userSettingsIsLoading$ = this.store.select(getUserSettingsIsLoading);

    // compare with distinctUntilChanged to avoid double calls
    const refObjectsSubscription = this.store.select(getRefObjectsAll)
      .pipe(distinctUntilChanged((prev, curr) => prev.length === curr.length))
      .subscribe(refObjects => {
        this.refObjects = refObjects;
        this.batchTotalAmountAccounts(this.refObjects);
      });
    const settingsSubscription = this.store.select(getUserSettings).subscribe(userSettings => {
      if (!userSettings) {
        return;
      }
      if (userSettings.widgets.length) {
        this.widgetsList = userSettings.widgets
          .sort((a, b) => a.orderIndex - b.orderIndex)
          .map(({width, type}) => ({ width, type }));
        this.getRemovedWidgets();
      } else {
        this.widgetsList = this.defaultWidgetsList;
        this.removedWidgets = [];
      }
      this.userSettings = userSettings;
    });
    this.store.dispatch(UserActions.UserSettingsLoad({}));

    this.subscription
      .add(refObjectsSubscription)
      .add(settingsSubscription);


    // DnD mobile support
    polyfill({
      // use this to make use of the scroll behavior
      dragImageTranslateOverride: scrollBehaviourDragImageTranslateOverride
    });

    // workaround to make scroll prevent work in iOS Safari > 10
    try {
      window.addEventListener('touchmove', () => {
      }, {passive: false});
    } catch (e) {
    }
  }

  // TODO: remove this method when auth would work
  getToken() {
    const token = this.oauthService.getAccessToken();
    console.log('getAccessToken', token);
    this.store.dispatch(AuthActions.authSuccess({token}));
  }

  // TODO: remove this method when auth would work
  get() {
    const userSettings = {
      ...this.userSettings,
      widgets: this.widgetsList.map(({width, type}, index) => ({ width, type, orderIndex: index }))
    };
    this.store.dispatch(UserActions.UserSettingsUpdate({userSettings}));
  }

  batchTotalAmountAccounts(refObjects) {
    if (refObjects && refObjects.length) {
      const refObjectIds = refObjects.map(item => item.id);
      const startOfTheYear = this.utilsService.startOfYear();
      const startDate = this.utilsService.dateToString(startOfTheYear);
      this.store.dispatch(actions.BatchTotalAmountAccounts({refObjectIds, startDate, endDate: null, provideMonthAmounts: false}));
    }
  }

  saveLayout() {
    this.animationEnds = true;
    this.isEditMode = false;
    const userSettings = {
      ...this.userSettings,
      widgets: this.widgetsList.map(({width, type}, index) => ({ width, type, orderIndex: index }))
    };
    this.store.dispatch(UserActions.UserSettingsUpdate({userSettings}));
    setTimeout(() => this.animationEnds = false, 1000);
  }

  ngOnInit() {
  }

  private calculateDifference(event: ResizeEvent): number {
    const base = event.edges.right !== undefined ? Number(event.edges.right) : -event.edges.left;
    if (!base) {
      return 0;
    }
    return this.lastResizeDifference > -1
      ? base > -1 ? base - this.lastResizeDifference : base
      : base > -1 ? base : base - this.lastResizeDifference;
  }

  validateResize(event: ResizeEvent, type: string): boolean {
    const listElement = this.widgetsList.find(item => item.type === type);
    const difference = this.calculateDifference(event);

    if (difference > 50 && listElement.width < 3) {
      listElement.width = listElement.width + 1;
      this.lastResizeDifference = Number(difference);

    } else if (difference < -49 && listElement.width > 1) {
      listElement.width = listElement.width - 1;
      this.lastResizeDifference = Number(difference);

    }
    return false;
  }

  onResizeEnd(event: ResizeEvent): void {
    console.log('Element was resized', event);
    this.lastResizeDifference = 0;
  }

  makeValidateResize = (type: string) => {
    return (event: ResizeEvent) => this.validateResize(event, type);
  };

  // DnD section
  onDragged(item: any) {
    const index = this.widgetsList.indexOf(item);
    this.widgetsList.splice(index, 1);
  }

  onDrop(event: DndDropEvent) {
    const index = event.index > -1 ? event.index : this.widgetsList.length;
    this.widgetsList.splice(index, 0, event.data);
  }

  onRemoveWidget(type) {
    this.widgetsList = this.widgetsList.filter(item => item.type !== type);
  }

  addWidget() {
    const dialogRef = this.dialog.open(AddWidgetsDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
      data: this.removedWidgets
    });

    const dialogSubscription = dialogRef.componentInstance.onSelectWidgets.subscribe(addedWidgets => {
      this.widgetsList.push(...addedWidgets);
      this.getRemovedWidgets();
    });
    this.subscription.add(dialogSubscription);
  }

  getRemovedWidgets() {
    this.removedWidgets = this.defaultWidgetsList.filter(item => !this.widgetsList.map(widget => widget.type).includes(item.type));
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
