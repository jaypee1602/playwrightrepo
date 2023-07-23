import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RefObject } from '@app/shared/models';
import { RefObjectService, UtilsService } from '@app/shared/services/local';
import { State } from '@app/core/store';
import * as MyUserActions from '@app/core/store/my-user/my-user.actions';
import * as actions from '@app/features/dashboard/dashboard.actions';
import { UntilDestroy } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';

// optional import of scroll behaviour
import { Observable } from 'rxjs';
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
  ) {}

  public ngOnInit(): void {
    this.refObjects$ = this.refObjectService.getAllRefObjects();
    this.refObjects = this.refObjectService.refObjects;
    this.batchTotalAmountAccounts(this.refObjects);
    this.store.dispatch(MyUserActions.MyUserSettingsLoad());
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
}
