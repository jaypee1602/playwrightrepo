import { TranslateService } from '@ngx-translate/core';
import {Component, Input, OnInit} from '@angular/core';
import {FormGroup} from '@angular/forms';

@Component({
  selector: 'do-month-select',
  templateUrl: './month-select.component.html'
})
export class MonthSelectComponent implements OnInit {

  yearsList = [
    { value: `${(new Date()).getFullYear()}` },
    { value: `${(new Date()).getFullYear() - 1}` },
    { value: `${(new Date()).getFullYear() - 2}` },
    { value: `${(new Date()).getFullYear() - 3}` },
  ];

  monthsList = [
    { name: this.translateService.instant('months.1'), value: '01' },
    { name: this.translateService.instant('months.2'), value: '02' },
    { name: this.translateService.instant('months.3'), value: '03' },
    { name: this.translateService.instant('months.4'), value: '04' },
    { name: this.translateService.instant('months.5'), value: '05' },
    { name: this.translateService.instant('months.6'), value: '06' },
    { name: this.translateService.instant('months.7'), value: '07' },
    { name: this.translateService.instant('months.8'), value: '08' },
    { name: this.translateService.instant('months.9'), value: '09' },
    { name: this.translateService.instant('months.10'), value: '10' },
    { name: this.translateService.instant('months.11'), value: '11' },
    { name: this.translateService.instant('months.12'), value: '12' },
  ];

  @Input() formGroup: FormGroup;
  @Input() label: string;
  @Input() monthLabel = '';
  @Input() controlName: string;
  @Input() isEmptyValue: boolean;

  constructor(private translateService: TranslateService) {
  }

  ngOnInit() {
  }

}
