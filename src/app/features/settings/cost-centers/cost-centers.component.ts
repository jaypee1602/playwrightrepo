import {Component, OnDestroy, OnInit} from '@angular/core';
import {CostCenter} from '@app/core/models';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {EntityActions, getCostCenters1byRefObjectId, getCostCenters2byRefObjectId, getCostCentersIsLoading} from '@app/core/entities';
import {combineLatest, Observable, Subscription} from 'rxjs';
import {ConfirmDialogService} from '@app/core/services';

@Component({
  selector: 'do-cost-centers',
  templateUrl: './cost-centers.component.html',
  styleUrls: ['./cost-centers.component.scss']
})
export class CostCentersComponent implements OnInit, OnDestroy {

  selectedCostCenter: CostCenter;
  costCenters1: CostCenter[];
  costCenters2: CostCenter[];
  isLoading$: Observable<boolean>;
  selectedRefObjectId: number;

  private subscription: Subscription = new Subscription();

  constructor(
    private store: Store<State>,
    private confirmDialogService: ConfirmDialogService) {
  }

  ngOnInit() {
  }

  handleSelectRefObject(refObjectId) {
    this.selectedRefObjectId = refObjectId;
    if (refObjectId) {
      this.getCostCenters(refObjectId);
    }
  }

  getCostCenters(refObjectId) {
    this.store.dispatch(EntityActions.CostCentersActions.CostCentersLoad({refObjectId}));

    this.isLoading$ = this.store.select(getCostCentersIsLoading);
    const costCentersSubscription = combineLatest(
      [this.store.select(getCostCenters1byRefObjectId, refObjectId), this.store.select(getCostCenters2byRefObjectId, refObjectId)]
    )
      .subscribe(([costCenters1, costCenters2]) => {
        this.costCenters1 = costCenters1;
        this.costCenters2 = costCenters2;
      });
    this.subscription.add(costCentersSubscription);
  }

  onDeleteCostCenter(costCenterId) {
    const refObjectId = this.selectedRefObjectId;
    this.confirmDialogService
      .open('Wollen Sie den Kostenstelle wirklich löschen?')
      .subscribe(result => {
        if (result) {
          this.store.dispatch(EntityActions.CostCentersActions.DeleteCostCenter({refObjectId, costCenterId}));
          this.checkDeletedCostCenter(costCenterId);
        }
      });
  }

  onEditCostCenter(costCenter) {
    this.selectedCostCenter = costCenter;
  }

  onUpsertCostCenter(costCenter) {
    const refObjectId = this.selectedRefObjectId;
    costCenter.refObjectId = refObjectId;
    this.store.dispatch(EntityActions.CostCentersActions.UpsertCostCenter({refObjectId, costCenter}));
  }

  checkDeletedCostCenter(id) {
    if (this.selectedCostCenter && this.selectedCostCenter.id === id) {
      this.selectedCostCenter = null;
    }
  }

  onResetForm() {
    this.selectedCostCenter = null;
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
