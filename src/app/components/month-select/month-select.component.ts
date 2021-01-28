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
    { name: 'Januar', value: '01' },
    { name: 'Februar', value: '02' },
    { name: 'März', value: '03' },
    { name: 'April', value: '04' },
    { name: 'Mai', value: '05' },
    { name: 'Juni', value: '06' },
    { name: 'Juli', value: '07' },
    { name: 'August', value: '08' },
    { name: 'September', value: '09' },
    { name: 'Oktober', value: '10' },
    { name: 'November', value: '11' },
    { name: 'Dezember', value: '12' },
  ];

  @Input() formGroup: FormGroup;
  @Input() label: string;
  @Input() controlName: string;
  @Input() isEmptyValue: boolean;

  constructor() {
  }

  ngOnInit() {
  }

}
