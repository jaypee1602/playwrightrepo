import { Component, Output, EventEmitter, Optional, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CostCenter } from '@app/core/models';

@Component({
  selector: 'do-forward-dialog',
  templateUrl: './cost-center-dialog.component.html',
})
export class CostCenterDialogComponent {
  costCenterName: string;

  isCostCenter1 = true;

  @Output() createCostCenter = new EventEmitter<Partial<CostCenter>>();

  constructor(@Optional() @Inject(MAT_DIALOG_DATA) public refObjectId: number) {}

  onSave() {
    this.createCostCenter.emit({ isCostCenter1: this.isCostCenter1, name: this.costCenterName });
  }
}
