import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CostCenter } from '@app/core/models';

@Component({
  selector: 'do-upsert-cost-center',
  templateUrl: './upsert-cost-center.component.html',
  styleUrls: ['./upsert-cost-center.component.scss'],
})
export class UpsertCostCenterComponent {
  isCostCenter1 = true; // used ngModel, because with formControl we can't set initial value for 'isCostCenter1'

  _costCenter: CostCenter;

  formGroup: FormGroup;

  @Input() set costCenter(costCenter: CostCenter) {
    this.formGroup.reset();
    this._costCenter = costCenter;
    if (costCenter) {
      this.formGroup.patchValue(costCenter);
    }
  }

  @Output() upsertCostCenter = new EventEmitter<CostCenter>();

  @Output() resetForm = new EventEmitter();

  constructor(private fb: FormBuilder) {
    this.formGroup = this.fb.group({
      id: [''],
      name: ['', Validators.required],
      datevReference: [''],
    });
  }

  onUpsertCostCenter() {
    const costCenter = this.getCostCenter();
    this.upsertCostCenter.emit(costCenter);
    this.onResetForm();
  }

  getCostCenter() {
    const costCenter = { ...this.formGroup.value };
    costCenter.isCostCenter1 = this.isCostCenter1;
    return costCenter;
  }

  onResetForm() {
    this.formGroup.reset();
    this.resetForm.emit();
    this.isCostCenter1 = true;
  }
}
