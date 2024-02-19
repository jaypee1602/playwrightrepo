import { Component } from '@angular/core';
import { CostCenter, State } from '@app/shared/models';
import { Store } from '@ngrx/store';
import { EntityActions } from '@app/store/entities';
import { getCostCentersIsLoading } from '@app/store/entities/costCenters';
import { Observable } from 'rxjs';
import { ConfirmDialogService } from '@app/shared/services/local';
import { UntilDestroy } from '@ngneat/until-destroy';
import { routesList } from '@app/shared/constants';
import { CostCenterService } from '@app/shared/services/local/cost-center.service';

@UntilDestroy()
@Component({
  selector: 'do-cost-centers',
  templateUrl: './cost-centers.component.html',
  styleUrls: ['./cost-centers.component.scss'],
})
export class CostCentersComponent {
  isLoading$: Observable<boolean>;

  constructor(
    private store: Store<State>,
    private confirmDialogService: ConfirmDialogService,
    private costCenterService: CostCenterService,
  ) {}

  handleSelectRefObject(refObjectId: number): void {
    this.onResetForm();
    this.costCenterService.selectedRefObjectId = refObjectId;
    if (refObjectId) {
      this.getCostCenters(refObjectId);
    }
  }

  getCostCenters(refObjectId: number): void {
    const isLoading = true;
    const showFinancialAssetsCostCenters = true;
    this.store.dispatch(
      EntityActions.CostCentersActions.CostCentersLoad({
        refObjectId,
        isLoading,
        showFinancialAssetsCostCenters,
      }),
    );
    this.isLoading$ = this.store.select(getCostCentersIsLoading);
  }

  onEditCostCenter(costCenter: CostCenter): void {
    this.costCenterService.selectedCostCenter = costCenter;
  }

  onResetForm(): void {
    this.costCenterService.selectedCostCenter = null;
  }

  protected readonly routesList = routesList;
}
