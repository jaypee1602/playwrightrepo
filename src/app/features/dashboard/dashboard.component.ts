import {Component, OnDestroy, OnInit} from '@angular/core';
import {Observable, Subscription} from 'rxjs';
import {RefObject, UserSettings} from '@app/core/models';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {getRefObjectsAll, getRefObjectsTree} from '@app/core/entities';
import {DndDropEvent} from 'ngx-drag-drop';
import {ResizeEvent} from 'angular-resizable-element';

import {polyfill} from 'mobile-drag-drop';
// optional import of scroll behaviour
import {scrollBehaviourDragImageTranslateOverride} from 'mobile-drag-drop/scroll-behaviour';
import {NotificationService} from '@app/core/services';
import * as UserActions from '@app/core/store/user/user.actions';
import {getUserSettingsIsLoading, getUserSettings} from '@app/core/store/user/user.selectors';
import {distinctUntilChanged} from 'rxjs/operators';
import * as actions from '@app/features/dashboard/dashboard.actions';

declare interface WidgetDescriptor {
  type: string;
  width: number;
  disabled?: boolean;
}

@Component({
  selector: 'do-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit, OnDestroy {

  refObject$: Observable<RefObject>;
  userSettingsIsLoading$: Observable<boolean>;
  chartData: any;
  refObjects: any;

  widgetsList: WidgetDescriptor[] = [];

  private defaultWidgetsList = [
    {width: 1, type: 'taskManager'},
    {width: 1, type: 'organigram'},
    {width: 2, type: 'overviewChart'},
    {width: 1, type: 'paymentAccountsSum'},
    {width: 1, type: 'creditorsWidget'},
    {width: 1, type: 'debtorsWidget'},
    {width: 1, type: 'openPositions'},
    {width: 1, type: 'guv'},
    {width: 1, type: 'bankBalance'},
    {width: 1, type: 'transactionsWidget'},
    {width: 1, type: 'liquidity'},
  ];

  private userSettings: UserSettings = null;

  layout = {
    container: 'row',
    list: 'row',
    dndHorizontal: true
  };

  draggingIsAllowed = false;
  animationEnds = false;
  lastResizeDifference = 0;

  private subscription: Subscription = new Subscription();

  constructor(
    private store: Store<State>,
    private notificationService: NotificationService
  ) {
    this.refObject$ = this.store.select(getRefObjectsTree);
    this.userSettingsIsLoading$ = this.store.select(getUserSettingsIsLoading);

    // compare with distinctUntilChanged to avoid double requests
    const refObjectSubscription = this.store.select(getRefObjectsAll)
      .pipe(distinctUntilChanged((prev, curr) => prev.length === curr.length))
      .subscribe(refList => {
        this.refObjects = refList;
        this.showGraph();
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
      } else {
        this.widgetsList = this.defaultWidgetsList;
      }
      this.userSettings = userSettings;
    });
    this.store.dispatch(UserActions.UserSettingsLoad({}));

    this.subscription
      .add(refObjectSubscription)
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

  batchTotalAmountAccounts(refObjects) {
    if (refObjects && refObjects.length) {
      const refObjectIds = refObjects.map(item => item.id);
      this.store.dispatch(actions.BatchTotalAmountAccounts({refObjectIds}));
    }
  }

  saveLayout() {
    this.animationEnds = true;
    this.draggingIsAllowed = false;
    const userSettings = {
      ...this.userSettings,
      widgets: this.widgetsList.map(({width, type}, index) => ({ width, type, orderIndex: index }))
    };
    this.store.dispatch(UserActions.UserSettingsUpdate({userSettings}));
    setTimeout(() => this.animationEnds = false, 1000);
  }

  getLinks(refObject) {
    return refObject.childrenIds.map(item => (
      {
        id: 'id' + refObject.id + item,
        source: '' + refObject.id,
        target: '' + item,
      }
    ));
  }

  getNodes(refObject) {
    return ({
      id: `${refObject.id}`,
      label: refObject.name || `${refObject.firstName} ${refObject.lastName ? refObject.lastName : ''}`,
      type: refObject.nodeType
    });
  }

  ngOnInit() {
  }

  showGraph() {
    let links = [];
    const nodes = [];

    this.refObjects.forEach((refObject: any) => {
      nodes.push(this.getNodes(refObject));
      if (refObject.childrenIds && refObject.childrenIds.length) {
        links = [...links, ...this.getLinks(refObject)];
      }
    });

    this.chartData = {
      nodes,
      links
    };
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

  onRemoveWidget(type, width, index) {
    this.removeWidget(type);
    const notificationSubscription = this.notificationService.openWidgetSnackBar('Widget entfernen').subscribe(({dismissedByAction}) => {
      if (dismissedByAction) {
        this.restoreWidget(type, width, index);
      }
    });
    this.subscription.add(notificationSubscription);
  }

  removeWidget(type) {
    this.widgetsList = this.widgetsList.filter(item => item.type !== type);
  }

  restoreWidget(type, width, index) {
    this.widgetsList.splice(index, 0, {width, type});
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
