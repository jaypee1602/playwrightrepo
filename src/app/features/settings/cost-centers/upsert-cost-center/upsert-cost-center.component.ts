import { Component, EventEmitter, Inject, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CostCenter, State } from '@app/shared/models';
import { combineLatest } from 'rxjs';
import { startWith, switchMap } from 'rxjs/operators';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { getCostCenterNameExists } from '@app/store/entities/costCenters';
import { Store } from '@ngrx/store';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CostCenterService } from '@app/shared/services/local/cost-center.service';
import { MessageTypes } from '@app/shared/components/messages/messags.enum';

declare interface UpsertCostCenterData {
  costCenter: CostCenter;
  isCostCenter1: boolean;
  financial: boolean;
}

@UntilDestroy()
@Component({
  selector: 'do-upsert-cost-center',
  templateUrl: './upsert-cost-center.component.html',
  styleUrls: ['./upsert-cost-center.component.scss'],
})
export class UpsertCostCenterComponent {
  isCostCenter1 = true; // used ngModel, because with formControl we can't set initial value for 'isCostCenter1'

  isFinancial = false;

  _costCenter: CostCenter;

  isNameExist = false;

  formGroup: FormGroup;

  @Output() upsertCostCenter = new EventEmitter<void>();

  @Output() resetForm = new EventEmitter();

  constructor(
    @Inject(MAT_DIALOG_DATA) public dialogData: UpsertCostCenterData,
    private fb: FormBuilder,
    private costCenterService: CostCenterService,
    private store: Store<State>,
  ) {
    this.isCostCenter1 = dialogData.isCostCenter1;
    this.isFinancial = dialogData.financial;
    this.initForm();
    this.setCostCenter(dialogData.costCenter);
    this.checkIfNameExistOnTyping();
  }

  initForm(): void {
    this.formGroup = this.fb.group({
      id: [''],
      name: [{ value: '', disabled: this.isFinancial }, Validators.required],
      datevReference: [''],
    });
  }

  setCostCenter(costCenter: CostCenter) {
    this.formGroup.reset();
    this._costCenter = costCenter;
    if (costCenter) {
      this.formGroup.patchValue(costCenter);
    }
  }

  onUpsertCostCenter(): void {
    const costCenter = this.getCostCenter();
    this.costCenterService.onUpsertCostCenter(costCenter);
    this.onResetForm();
  }

  getCostCenter(): CostCenter {
    const costCenter = { ...this.formGroup.getRawValue() };
    costCenter.isCostCenter1 = this.isCostCenter1;
    return costCenter;
  }

  onResetForm(): void {
    this.formGroup.reset();
    this.resetForm.emit();
    this.isCostCenter1 = true;
  }

  checkIfNameExistOnTyping(): void {
    const nameControl = this.formGroup.get('name');
    const idControl = this.formGroup.get('id');
    combineLatest([
      nameControl.valueChanges,
      idControl.valueChanges.pipe(startWith(idControl.value as number)),
    ])
      .pipe(
        untilDestroyed(this),
        switchMap(([name, id]) => this.store.select(getCostCenterNameExists({ name, id }))),
      )
      .subscribe((isNameExist) => {
        this.isNameExist = isNameExist;
      });
  }

  protected readonly MessageTypes = MessageTypes;
}
