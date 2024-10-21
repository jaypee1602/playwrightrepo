import { Component, OnInit, signal, computed } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Params, Router } from '@angular/router';
import { RefObject, State } from '@app/shared/models';
import { RefObjectService, UtilsService } from '@app/shared/services/local';
import * as actions from '@app/store/dashboard/dashboard.actions';
import * as MyUserActions from '@app/store/my-user/my-user.actions';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { FinancialAssetsFacadeService } from '@app/shared/services/facade/financial-assets-facade.service';
import { filter, switchMap, of, BehaviorSubject } from 'rxjs';
import { DashboardApiService } from '@app/shared/services/api';
import { WealthWidget } from '@app/shared/models/wealth-widget.model';
import { MoveableWidgetsService } from './dashboard-ref-object/moveable-widgets/moveable-widgets.service';
import { MoveableWealthWidgetsService } from './dashboard-general/wealth-widgets-wrapper/moveable-wealth-widgets.service';

@UntilDestroy()
@Component({
  selector: 'do-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  public refObjects = signal<RefObject[]>([]);

  public activeRoute = signal<string>('');

  public refObjects$: BehaviorSubject<RefObject[]> = new BehaviorSubject<RefObject[]>([]);

  get isEditMode(): boolean {
    return this.moveableWidgetsService.isEditMode;
  }

  get isWealthWidgetsEditMode(): boolean {
    return this.moveableWealthWidgetsService.isWealthWidgetsEditMode;
  }

  get showWidgetsEditActions(): boolean {
    return Boolean(this.activatedRoute.snapshot.firstChild.paramMap.get('id'));
  }

  public showWealthWidgetsEditActions = computed(() => {
    const isGeneralTab = this.activeRoute().endsWith('/dashboard');
    return isGeneralTab && this.refObjects().length > 0;
  });

  get showRestoreWidgetsButton(): boolean {
    return Boolean(this.moveableWidgetsService.removedWidgets.length);
  }

  constructor(
    private store: Store<State>,
    private refObjectService: RefObjectService,
    private utilsService: UtilsService,
    private moveableWidgetsService: MoveableWidgetsService,
    private moveableWealthWidgetsService: MoveableWealthWidgetsService,
    private activatedRoute: ActivatedRoute,
    private financialAssetsFacadeService: FinancialAssetsFacadeService,
    private router: Router,
    private dashboardApiService: DashboardApiService,
  ) {}

  public ngOnInit(): void {
    this.loadRefObjects();
    this.activeRoute.set(this.router.url);
    this.batchTotalAmountAccounts(this.refObjects());
    this.store.dispatch(MyUserActions.MyUserSettingsLoad());
    this.subscribeToRouteChanges();
    this.fetchFinancialAssets(+this.activatedRoute.firstChild.snapshot.paramMap.get('id'));
  }

  private loadRefObjects(): void {
    this.refObjectService.getAllRefObjects().subscribe((response) => {
      this.refObjects.set(response);
      this.refObjects$.next(response);
      if (response.length > 0) {
        this.initializeWealthWidgetsOrder();
      }
    });
  }

  private initializeWealthWidgetsOrder(): void {
    this.moveableWealthWidgetsService.wealthWidgetsOrder$.pipe(untilDestroyed(this)).subscribe((order) => {
      if (order.length === 0) {
        this.dashboardApiService.getWealthWidgets().valueChanges.subscribe((response) => {
          const { wealthWidgets } = response.data;
          const widgetOrder = wealthWidgets.map((widget: WealthWidget) => widget.unit.id);
          const parsedWidgetOrder = widgetOrder.map((id) => parseInt(id, 10));

          // Check if the order is different before setting it to avoid recursion
          if (!this.arraysEqual(parsedWidgetOrder, order)) {
            this.moveableWealthWidgetsService.setWealthWidgetsOrder(parsedWidgetOrder);
            this.reorderRefObjects(parsedWidgetOrder);
          }
        });
      } else {
        this.reorderRefObjects(order);
      }
    });
  }

  // Helper function to compare two arrays
  private arraysEqual(arr1: number[], arr2: number[]): boolean {
    if (arr1.length !== arr2.length) return false;
    for (let i = 0; i < arr1.length; i += 1) {
      if (arr1[i] !== arr2[i]) return false;
    }
    return true;
  }

  private reorderRefObjects(wealthWidgetIds: number[]): void {
    if (!wealthWidgetIds) return;

    if (!this.refObjects()) {
      this.refObjects.set(this.refObjects$.value);
    }

    if (!this.refObjects()) return;

    const sortedRefObjects = [...this.refObjects()].sort((a, b) => {
      return wealthWidgetIds.indexOf(a.id) - wealthWidgetIds.indexOf(b.id);
    });

    this.refObjects.set(sortedRefObjects);
    this.refObjects$.next(sortedRefObjects);
  }

  private subscribeToRouteChanges() {
    this.router.events
      .pipe(
        untilDestroyed(this),
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        switchMap((event: NavigationEnd) => this.activatedRoute.firstChild?.params ?? of({})),
      )
      .subscribe((params: Params) => {
        const id = +params.id;
        this.fetchFinancialAssets(id);
        this.activeRoute.set(this.router.url);
      });
  }

  private fetchFinancialAssets(id?: number) {
    this.financialAssetsFacadeService.fetchFinancialAssets(id);
  }

  public setWidgetsEditMode(value: boolean): void {
    this.moveableWidgetsService.setEditMode(value);
  }

  public setWealthWidgetsEditMode(value: boolean): void {
    this.moveableWealthWidgetsService.setWealthWidgetsEditMode(value);
  }

  public saveWidgetsLayout(): void {
    this.moveableWidgetsService.saveLayout();
  }

  public saveWealthWidgetsLayout(): void {
    this.moveableWealthWidgetsService.saveWealthWidgetsLayout();
  }

  public openRemovedWidges(): void {
    this.moveableWidgetsService.openRemovedWidges(true);
  }

  batchTotalAmountAccounts(refObjects: RefObject[]): void {
    if (refObjects?.length) {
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
}
