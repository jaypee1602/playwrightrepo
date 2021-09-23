import { Component } from '@angular/core';
import { CostCenter } from '@app/core/models';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import {
  EntityActions,
  getCostCenters1byRefObjectId,
  getCostCenters2byRefObjectId,
  getCostCentersIsLoading,
} from '@app/core/entities';
import { combineLatest, Observable } from 'rxjs';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-cost-centers',
  templateUrl: './cost-centers.component.html',
  styleUrls: ['./cost-centers.component.scss'],
})
export class CostCentersComponent {
  selectedCostCenter: CostCenter;

  costCenters1: CostCenter[];

  costCenters2: CostCenter[];

  isLoading$: Observable<boolean>;

  selectedRefObjectId: number;

  constructor(private store: Store<State>, private confirmDialogService: ConfirmDialogService) {}

  handleSelectRefObject(refObjectId: number): void {
    this.onResetForm();
    this.selectedRefObjectId = refObjectId;
    if (refObjectId) {
      this.getCostCenters(refObjectId);
    }
  }

  getCostCenters(refObjectId: number): void {
    this.store.dispatch(EntityActions.CostCentersActions.CostCentersLoad({ refObjectId }));

    this.isLoading$ = this.store.select(getCostCentersIsLoading);
    combineLatest([
      this.store.select(getCostCenters1byRefObjectId, refObjectId),
      this.store.select(getCostCenters2byRefObjectId, refObjectId),
    ])
      .pipe(untilDestroyed(this))
      .subscribe(([costCenters1, costCenters2]) => {
        this.costCenters1 = costCenters1;
        this.costCenters2 = costCenters2;
      });
  }

  onDeleteCostCenter(costCenterId: number): void {
    const refObjectId = this.selectedRefObjectId;
    this.confirmDialogService
      .open('views.dialogues.deleteCostCenter')
      .pipe(untilDestroyed(this))
      .subscribe((result) => {
        if (result) {
          this.store.dispatch(
            EntityActions.CostCentersActions.DeleteCostCenter({
              refObjectId,
              costCenterId,
            }),
          );
          this.checkDeletedCostCenter(costCenterId);
        }
      });
  }

  onEditCostCenter(costCenter: CostCenter): void {
    this.selectedCostCenter = costCenter;
  }

  onUpsertCostCenter(costCenter: CostCenter): void {
    this.store.dispatch(
      EntityActions.CostCentersActions.UpsertCostCenter({
        refObjectId: this.selectedRefObjectId,
        costCenter,
      }),
    );
  }

  checkDeletedCostCenter(id: number): void {
    if (this.selectedCostCenter && this.selectedCostCenter.id === id) {
      this.selectedCostCenter = null;
    }
  }

  onResetForm(): void {
    this.selectedCostCenter = null;
  }
}
