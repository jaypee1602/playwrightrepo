import { Component, OnInit } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { CostCenter, State } from '@app/shared/models';
import { Store } from '@ngrx/store';
import { getCostCenters1All, getCostCentersIsLoading } from '@app/store/entities/costCenters';
import { Observable } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { UpsertCostCenterComponent } from '@app/features/settings/cost-centers/upsert-cost-center/upsert-cost-center.component';
import { CostCenterService } from '@app/shared/services/local/cost-center.service';
import { MessageTypes } from '@app/shared/components/messages/messags.enum';

@UntilDestroy()
@Component({
  selector: 'do-cost-center-1',
  templateUrl: './cost-center-1.component.html',
  styleUrls: ['./cost-center-1.component.scss'],
})
export class CostCenter1Component implements OnInit {
  costCenters1: CostCenter[];

  financialAssets: CostCenter[];

  isLoading$: Observable<boolean>;

  constructor(
    private store: Store<State>,
    private dialog: MatDialog,
    private costCenterService: CostCenterService,
  ) {}

  ngOnInit(): void {
    this.getCostCenters();
  }

  getCostCenters(): void {
    this.isLoading$ = this.store.select(getCostCentersIsLoading);
    this.store
      .select(getCostCenters1All)
      .pipe(untilDestroyed(this))
      .subscribe((costCenters) => {
        this.costCenters1 = costCenters.filter((costCenter) => !costCenter.belongsToFinancialAsset);
        this.financialAssets = costCenters
          .filter((costCenter) => costCenter.belongsToFinancialAsset)
          .filter((item) => !item.archived);
      });
  }

  openAddForm(): void {
    this.dialog.open(UpsertCostCenterComponent, {
      width: '520px',
      panelClass: 'dialog-centered',
      data: {
        isCostCenter1: true,
      },
    });
  }

  onDeleteCostCenter($event: number) {
    this.costCenterService.onDeleteCostCenter($event);
  }

  onEditCostCenter($event: CostCenter, financial = false) {
    this.dialog.open(UpsertCostCenterComponent, {
      width: '520px',
      panelClass: 'dialog-centered',
      data: {
        costCenter: $event,
        financial,
      },
    });
  }

  protected readonly MessageTypes = MessageTypes;
}
