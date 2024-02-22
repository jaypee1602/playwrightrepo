import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { FloatLabelType, MatFormFieldAppearance } from '@angular/material/form-field';
import { FilterSelectNames } from '@app/shared/constants';
import { FinancialAsset } from '@app/shared/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Subject } from 'rxjs';

@UntilDestroy()
@Component({
  selector: 'do-financial-assets-select',
  templateUrl: './financial-assets-select.component.html',
})
export class FinancialAssetsSelectComponent implements OnChanges {
  filterSelectNames = FilterSelectNames;

  _selectedId: number | number[];

  @Input() financialAssets: FinancialAsset[];

  @Input() set disabled(value: boolean) {
    if (this.formGroup) {
      if (value) {
        this.formGroup.controls.financialAssetId.disable();
      } else {
        this.formGroup.controls.financialAssetId.enable();
      }
    }
  }

  @Input() set selectedId(selectedId: number | number[]) {
    this._selectedId = selectedId;
    if (selectedId) {
      // setTimeout is used for fix two ways data binding error: "Expression has changed after it was checked..."
      setTimeout(() => this.onSelectFinancialAsset(this._selectedId), 10);
    }
  }

  @Input() set openChanges(openChanges: Subject<string>) {
    if (openChanges) {
      openChanges.pipe(untilDestroyed(this)).subscribe((name) => {
        if (name === this.filterSelectNames.financialAsset) {
          this.select.open();
        }
      });
    }
  }

  @Input() isLoading: boolean;

  @Input() isEmptyValue: boolean;

  @Input() floatLabel: FloatLabelType;

  @Input() multiple: boolean;

  @Input() title: string;

  @Input() formGroup: FormGroup;

  @Input() appearance: MatFormFieldAppearance;

  @Input() selectedIds: number[];

  @Input() filter: boolean;

  @Output() selectFinancialAsset = new EventEmitter<FinancialAsset | FinancialAsset[]>();

  @ViewChild('select') select;

  constructor(private fb: FormBuilder) {
    this.formGroup = this.fb.group({
      financialAssetId: [''],
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.financialAssets) {
      const { currentValue, previousValue } = changes.financialAssets;
      if (currentValue?.length && JSON.stringify(currentValue) !== JSON.stringify(previousValue)) {
        const id = changes.selectedId ? changes.selectedId.currentValue : this.selectedId;
        if (id) {
          // setTimeout is used for fix two ways data binding error: "Expression has changed after it was checked..."
          setTimeout(() => this.onSelectFinancialAsset(id), 10);
        }
      }
    }
  }

  onSelectFinancialAsset(financeAssetId: number | number[]): void {
    const financeAsset = this.getSelectedFinancialAsset(financeAssetId);
    this.selectFinancialAsset.emit(financeAsset);
  }

  getSelectedFinancialAsset(financeAssetId: number | number[]): FinancialAsset | FinancialAsset[] {
    if (this.multiple && Array.isArray(financeAssetId)) {
      return this.financialAssets.filter((item: FinancialAsset) => financeAssetId.indexOf(item.id) !== -1);
    }
    return this.financialAssets.find((financeAsset) => financeAsset.id === financeAssetId);
  }
}
