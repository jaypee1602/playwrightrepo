import { Directive, EventEmitter, HostListener, Input, OnInit, Output } from '@angular/core';
import { FormArray, FormGroup } from '@angular/forms';
import { TaxAccountType } from '@app/shared/models/account.model';
import { PositionService } from '@app/shared/services/local/position.service';
import currency from 'currency.js';

@Directive({
  selector: '[doTaxAccountChange]',
})
export class TaxAccountChangeDirective {
  @Input() formPositionsArray: FormArray;

  @Input() index: number;

  @Input() formGroup: FormGroup;

  @Output() taxAccountChange = new EventEmitter<number>();

  constructor(private positionService: PositionService) {}

  @HostListener('taxAccountChange', ['$event'])
  onTaxAccountChange(event: any): void {
    if (event.target && event.target.value) {
      const value = TaxAccountType[event.target.value];
      this.positionService.setFormPositions(this.formGroup);
      this.positionService.changeTaxRate(value, this.index);
      this.checkNettoAndUstSum(this.formPositionsArray.at(this.index));
      this.taxAccountChange.emit(value);
      console.log('WE HAVE', value);
    }
  }

  public showBruttoSumUpError(positionControls): boolean {
    if (!positionControls?.betrag?.touched) {
      return false;
    }

    const result =
      currency((positionControls?.ust?.value || 0) + (positionControls?.netto?.value || 0)).value !==
      currency(positionControls?.betrag?.value).value;

    return result;
  }

  public checkNettoAndUstSum(positionControls) {
    if (this.showBruttoSumUpError(positionControls)) {
      this.setErrorsForNettoAndUstSumUp(positionControls, { bruttoSumUpError: true });
    } else {
      this.setErrorsForNettoAndUstSumUp(positionControls, null);
    }
  }

  private setErrorsForNettoAndUstSumUp(positionControls, error: null | Record<string, boolean>): void {
    positionControls?.ust?.setErrors(error);
    positionControls?.taxBookingAccountId?.setErrors(error);
    positionControls?.netto?.setErrors(error);
    positionControls?.betrag?.setErrors(error);

    positionControls?.netto?.markAsTouched();
    positionControls?.ust?.markAsTouched();
    positionControls?.taxBookingAccountId?.markAsTouched();
    positionControls?.betrag?.markAsTouched();
  }
}
