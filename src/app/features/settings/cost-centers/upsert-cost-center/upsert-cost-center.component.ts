import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CostCenter } from '@app/shared/models';
import { combineLatest } from 'rxjs';
import { startWith, switchMap } from 'rxjs/operators';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { getCostCenterNameExists } from '@app/core/entities';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';

@UntilDestroy()
@Component({
  selector: 'do-upsert-cost-center',
  templateUrl: './upsert-cost-center.component.html',
  styleUrls: ['./upsert-cost-center.component.scss'],
})
export class UpsertCostCenterComponent {
  isCostCenter1 = true; // used ngModel, because with formControl we can't set initial value for 'isCostCenter1'

  _costCenter: CostCenter;

  isNameExist = false;

  formGroup: FormGroup;

  @Input() set costCenter(costCenter: CostCenter) {
    this.formGroup.reset();
    this._costCenter = costCenter;
    if (costCenter) {
      this.formGroup.patchValue(costCenter);
    }
  }

  @Output() upsertCostCenter = new EventEmitter<void>();

  @Output() resetForm = new EventEmitter();

  constructor(private fb: FormBuilder, private store: Store<State>) {
    this.formGroup = this.fb.group({
      id: [''],
      name: ['', Validators.required],
      datevReference: [''],
    });
    this.checkIfNameExistOnTyping();
  }

  onUpsertCostCenter(): void {
    const costCenter = this.getCostCenter();
    this.upsertCostCenter.emit(costCenter);
    this.onResetForm();
  }

  getCostCenter(): void {
    const costCenter = { ...this.formGroup.value };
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
        switchMap(([name, id]) => this.store.select(getCostCenterNameExists, { name, id })),
      )
      .subscribe((isNameExist) => {
        this.isNameExist = isNameExist;
      });
  }
}
