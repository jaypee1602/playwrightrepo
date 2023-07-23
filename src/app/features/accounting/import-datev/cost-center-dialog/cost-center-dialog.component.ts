import { Component, Output, EventEmitter, Optional, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CostCenter } from '@app/shared/models';
import { getCostCenterNameExists } from '@app/core/entities';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { first } from 'rxjs/operators';

@UntilDestroy()
@Component({
  selector: 'do-forward-dialog',
  templateUrl: './cost-center-dialog.component.html',
})
export class CostCenterDialogComponent {
  costCenterName: string;

  isCostCenter1 = true;

  isNameExist = false;

  @Output() createCostCenter = new EventEmitter<Partial<CostCenter>>();

  constructor(@Optional() @Inject(MAT_DIALOG_DATA) public refObjectId: number, private store: Store<State>) {}

  onSave(): void {
    this.createCostCenter.emit({ isCostCenter1: this.isCostCenter1, name: this.costCenterName });
  }

  checkIfNameExistOnTyping(): void {
    this.store
      .select(getCostCenterNameExists, { name: this.costCenterName, id: null })
      .pipe(first(), untilDestroyed(this))
      .subscribe((isNameExist) => {
        this.isNameExist = isNameExist;
      });
  }
}
