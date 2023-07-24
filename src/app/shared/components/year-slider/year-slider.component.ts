import { Component, EventEmitter, Input, Output } from '@angular/core';
import { UtilsService } from '@app/shared/services/local';

@Component({
  selector: 'do-year-slider',
  templateUrl: './year-slider.component.html',
  styleUrls: ['./year-slider.component.scss'],
})
export class YearSliderComponent {
  @Input() activeYear = this.utilsService.currentYearAsNumber();

  @Input() isPrevBtnDisabled: boolean;

  @Input() isNextBtnDisabled: boolean;

  @Output() changeYear = new EventEmitter<number>();

  onChangeYear(diff: number): void {
    this.activeYear += diff;
    this.changeYear.emit(this.activeYear);
  }

  constructor(private utilsService: UtilsService) {}
}
