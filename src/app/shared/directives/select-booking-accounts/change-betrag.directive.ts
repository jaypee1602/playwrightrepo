import { Directive, Input, HostListener } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { PositionService } from '@app/shared/services/local/position.service';

@Directive({
  selector: '[doChangeBetrag]'
})
export class ChangeBetragDirective {
  @Input() formGroup: FormGroup;
  @Input() index: number;

  constructor(private positionService: PositionService) {}

  @HostListener('drop', ['$event.target.value'])
  @HostListener('paste', ['$event.target.value'])
  onChangeBetrag(value: string): void {
    this.positionService.changeBetrag(parseFloat(value), this.index);
  }

  @HostListener('input', ['$event.target.value'])
  onInputChange(value: string): void {
    this.positionService.changeBetrag(parseFloat(value), this.index);
    this.positionService.calculateAmounts(this.index);
  }
}