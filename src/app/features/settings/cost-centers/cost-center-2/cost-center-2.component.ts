import { Component, OnInit } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { CostCenter, State } from '@app/shared/models';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { MatDialog } from '@angular/material/dialog';
import { CostCenterService } from '@app/shared/services/local/cost-center.service';
import { getCostCenters2All, getCostCentersIsLoading } from '@app/store/entities/costCenters';
import { UpsertCostCenterComponent } from '@app/features/settings/cost-centers/upsert-cost-center/upsert-cost-center.component';

@UntilDestroy()
@Component({
  selector: 'do-cost-center-2',
  templateUrl: './cost-center-2.component.html',
  styleUrls: ['./cost-center-2.component.scss'],
})
export class CostCenter2Component implements OnInit {
  costCenters2: CostCenter[];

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
      .select(getCostCenters2All)
      .pipe(untilDestroyed(this))
      .subscribe((costCenters) => {
        this.costCenters2 = costCenters;
      });
  }

  openAddForm(): void {
    this.dialog.open(UpsertCostCenterComponent, {
      width: '520px',
      panelClass: 'dialog-centered',
      data: {
        isCostCenter1: false,
      },
    });
  }

  onDeleteCostCenter($event: number) {
    this.costCenterService.onDeleteCostCenter($event);
  }

  onEditCostCenter($event: CostCenter) {
    this.dialog.open(UpsertCostCenterComponent, {
      width: '520px',
      panelClass: 'dialog-centered',
      data: {
        costCenter: $event,
      },
    });
  }
}
