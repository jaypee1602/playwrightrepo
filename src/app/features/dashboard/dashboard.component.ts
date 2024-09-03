import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Params, Router } from '@angular/router';
import { RefObject, State } from '@app/shared/models';
import { RefObjectService, UtilsService } from '@app/shared/services/local';
import * as actions from '@app/store/dashboard/dashboard.actions';
import * as MyUserActions from '@app/store/my-user/my-user.actions';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { FinancialAssetsFacadeService } from '@app/shared/services/facade/financial-assets-facade.service';
import { Observable, filter, switchMap, of } from 'rxjs';
import { MoveableWidgetsService } from './dashboard-ref-object/moveable-widgets/moveable-widgets.service';

@UntilDestroy()
@Component({
  selector: 'do-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  private refObjects: RefObject[];

  public refObjects$: Observable<RefObject[]>;

  get isEditMode(): boolean {
    return this.moveableWidgetsService.isEditMode;
  }

  get showWidgetsEditActions(): boolean {
    return Boolean(this.activatedRoute.snapshot.firstChild.paramMap.get('id'));
  }

  get showRestoreWidgetsButton(): boolean {
    return Boolean(this.moveableWidgetsService.removedWidgets.length);
  }

  constructor(
    private store: Store<State>,
    private refObjectService: RefObjectService,
    private utilsService: UtilsService,
    private moveableWidgetsService: MoveableWidgetsService,
    private activatedRoute: ActivatedRoute,
    private financialAssetsFacadeService: FinancialAssetsFacadeService,
    private router: Router,
  ) {}

  public ngOnInit(): void {
    this.refObjects$ = this.refObjectService.getAllRefObjects();
    this.refObjects = this.refObjectService.refObjects;
    this.batchTotalAmountAccounts(this.refObjects);
    this.store.dispatch(MyUserActions.MyUserSettingsLoad());
    this.subscribeToRouteChanges();
    this.fetchFinancialAssets(+this.activatedRoute.firstChild.snapshot.paramMap.get('id'));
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
      });
  }

  private fetchFinancialAssets(id?: number) {
    this.financialAssetsFacadeService.fetchFinancialAssets(id);
  }

  public setWidgetsEditMode(value: boolean): void {
    this.moveableWidgetsService.setEditMode(value);
  }

  public saveWidgetsLayout(): void {
    this.moveableWidgetsService.saveLayout();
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
