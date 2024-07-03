import { Injectable } from '@angular/core';
import { CostCenter, State } from '@app/shared/models';
import { ConfirmDialogService } from '@app/shared/services/local/confirm-dialog.service';
import { EntityActions } from '@app/store/entities';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';

@UntilDestroy()
@Injectable({
  providedIn: 'root',
})
export class CostCenterService {
  selectedRefObjectId: number;

  selectedCostCenter: CostCenter;

  constructor(
    private store: Store<State>,
    private confirmDialogService: ConfirmDialogService,
  ) {}

  onUpsertCostCenter(costCenter: CostCenter): void {
    this.store.dispatch(
      EntityActions.CostCentersActions.UpsertCostCenter({
        refObjectId: this.selectedRefObjectId,
        costCenter,
      }),
    );
  }

  onDeleteCostCenter(costCenterId: number): void {
    const refObjectId = this.selectedRefObjectId;
    this.confirmDialogService
      .open('views.dialogues.deleteCostCenter', undefined, undefined, 'dialog-danger')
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

  checkDeletedCostCenter(id: number): void {
    if (this.selectedCostCenter && this.selectedCostCenter.id === id) {
      this.selectedCostCenter = null;
    }
  }
}
