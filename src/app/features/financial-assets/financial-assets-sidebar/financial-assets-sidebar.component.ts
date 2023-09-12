import { ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FinancialAsset, FinancialAssetType, FinancialAssetTypeEnum } from '@app/shared/models';
import { FinancialAssetsFacadeService } from '@app/shared/services/facade/financial-assets-facade.service';

@Component({
  selector: 'do-financial-assets-sidebar',
  templateUrl: './financial-assets-sidebar.component.html',
  styleUrls: ['./financial-assets-sidebar.component.scss'],
})
export class FinancialAssetsSidebarComponent implements OnInit {
  @Input() set activeFinancialAsset(asset: FinancialAsset) {
    this.selectedAsset = asset;
    this.selectedAssetType = asset?.type || null;
    if (asset) {
      this.financialAssetForm?.patchValue(asset);
      this.isMarketValueManuallyChanged = true;
      this.cdr.detectChanges();
    } else {
      this.financialAssetForm?.reset();
      this.isMarketValueManuallyChanged = false;
    }
  }

  @Output() private clearSelectAsset = new EventEmitter();

  @Output() private archiveAttempt = new EventEmitter<number>();

  public financialAssetForm: FormGroup;

  public readonly financialAssetTypeEnum = FinancialAssetTypeEnum;

  public selectedAsset: FinancialAsset = null;

  public selectedAssetType: FinancialAssetType = null;

  private isMarketValueManuallyChanged = false;

  constructor(
    private fb: FormBuilder,
    private financialAssetsFacadeService: FinancialAssetsFacadeService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.financialAssetForm = this.fb.group({
      refObjectId: [null, Validators.required],
      name: ['', Validators.required],
      type: [null, Validators.required],
      marketValue: [null],
      acquisitionValue: [null, Validators.required],
    });
  }

  public archiveFinancialAsset(): void {
    this.archiveAttempt.emit(this.selectedAsset.id);
  }

  public cancelEdit(): void {
    this.clearSelectAsset.emit();
  }

  marketValueChange(event) {
    const marketValueControl = this.financialAssetForm.get('marketValue');
    const acquisitionValueControl = this.financialAssetForm.get('acquisitionValue');
    const marketValue = event?.target?.value;

    this.isMarketValueManuallyChanged = Boolean(marketValue);

    if (!this.isMarketValueManuallyChanged && acquisitionValueControl.value) {
      marketValueControl.setValue(acquisitionValueControl.value);
    }
  }

  acquisitionValueInput(event) {
    if (!this.isMarketValueManuallyChanged) {
      const marketValueControl = this.financialAssetForm.get('marketValue');
      const marketValue = event?.target?.value;
      marketValueControl.setValue(marketValue);
    }
  }

  public changeAssetType(type: FinancialAssetType) {
    this.selectedAssetType = type;
    this.financialAssetForm.get('type').setValue(type);
    this.financialAssetForm.get('type').markAsDirty();
  }

  public onSelectRefObject(refObjectId: number): void {
    this.financialAssetForm.get('refObjectId').setValue(refObjectId);
    this.financialAssetForm.get('refObjectId').markAsDirty();
  }

  public resetForm(): void {
    this.selectedAssetType = null;
    this.financialAssetForm.reset();
  }

  public onSave(): void {
    if (this.selectedAsset) {
      this.financialAssetsFacadeService.updateFinancialAsset(
        this.financialAssetForm.value,
        this.financialAssetForm.get('refObjectId').value,
        this.selectedAsset.id,
      );
      this.cancelEdit();
    } else {
      this.financialAssetsFacadeService.createFinancialAsset(
        this.financialAssetForm.value,
        this.financialAssetForm.get('refObjectId').value,
      );
      this.resetForm();
    }
  }
}
