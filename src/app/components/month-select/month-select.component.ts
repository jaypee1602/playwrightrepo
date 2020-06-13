import {Component, Input, OnInit} from '@angular/core';
import {FormGroup} from '@angular/forms';

@Component({
  selector: 'do-month-select',
  templateUrl: './month-select.component.html'
})
export class MonthSelectComponent implements OnInit {

  monthList = [
    { name: 'Januar', value: `${(new Date()).getFullYear()}-01` },
    { name: 'Februar', value: `${(new Date()).getFullYear()}-02` },
    { name: 'März', value: `${(new Date()).getFullYear()}-03` },
    { name: 'April', value: `${(new Date()).getFullYear()}-04` },
    { name: 'Mai', value: `${(new Date()).getFullYear()}-05` },
    { name: 'Juni', value: `${(new Date()).getFullYear()}-06` },
    { name: 'Juli', value: `${(new Date()).getFullYear()}-07` },
    { name: 'August', value: `${(new Date()).getFullYear()}-08` },
    { name: 'September', value: `${(new Date()).getFullYear()}-09` },
    { name: 'Oktober', value: `${(new Date()).getFullYear()}-10` },
    { name: 'November', value: `${(new Date()).getFullYear()}-11` },
    { name: 'Dezember', value: `${(new Date()).getFullYear()}-12` },
  ];

  @Input() formGroup: FormGroup;
  @Input() label: string;
  @Input() controlName: string;

  constructor() {
  }

  ngOnInit() {
  }

}
