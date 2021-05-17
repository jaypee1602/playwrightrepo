import { Component, EventEmitter, Input, Output } from '@angular/core';
import { UtilsService } from '@app/core/services';

@Component({
  selector: 'do-year-slider',
  templateUrl: './year-slider.component.html',
  styleUrls: ['./year-slider.component.scss'],
})
export class YearSliderComponent {
  @Input() activeYear = this.utilsService.dateToYearAsNumber(this.utilsService.today());

  @Input() isPrevBtnDisabled: boolean;

  @Input() isNextBtnDisabled: boolean;

  @Output() changeYear = new EventEmitter<number>();

  onChangeYear(diff: number) {
    this.activeYear += diff;
    this.changeYear.emit(this.activeYear);
  }

  constructor(private utilsService: UtilsService) {}
}
