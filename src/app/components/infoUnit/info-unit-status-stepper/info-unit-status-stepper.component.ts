import {Component, Input, OnInit} from '@angular/core';

@Component({
  selector: 'do-info-unit-status-stepper',
  templateUrl: './info-unit-status-stepper.component.html',
  styleUrls: ['./info-unit-status-stepper.component.scss']
})
export class InfoUnitStatusStepperComponent implements OnInit {
  step;

  get status() {
    return this.step;
  }

  @Input() set status(status) {
    console.log('status', status);

      switch (true) {
        case status < 100:
          this.step = 0;
          break;
        case status < 150:
          this.step = 1;
          break;
        case status < 200:
          this.step = 2;
          break;
        default: this.step = 0;
      }


    console.log('step', this.step);
  }

  constructor() {}

  ngOnInit() {
  }


}
