import {Component, Input, OnInit} from '@angular/core';

export enum Steps {
  PreRegistration = 0,
  Partners = 1,
  DetailsRegistration = 2
}

@Component({
  selector: 'do-info-unit-status-stepper',
  templateUrl: './info-unit-status-stepper.component.html',
  styleUrls: ['./info-unit-status-stepper.component.scss']
})
export class InfoUnitStatusStepperComponent implements OnInit {

  isLinear = false;
  currentStep: number;

  @Input() set status(status) {
    switch (true) {
      case status < 100:
        this.currentStep = Steps.PreRegistration;
        break;
      case status < 150:
        this.currentStep = Steps.Partners;
        break;
      case status < 200:
        this.currentStep = Steps.DetailsRegistration;
        break;
      default:
        this.currentStep = Steps.DetailsRegistration;
    }
  }

  constructor() {
  }

  ngOnInit() {
  }

}
