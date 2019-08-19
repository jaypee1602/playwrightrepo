import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InfoUnitStatusStepperComponent } from './info-unit-status-stepper.component';
import {MatStepperModule} from '@angular/material';

@NgModule({
  declarations: [
    InfoUnitStatusStepperComponent
  ],
  imports: [
    CommonModule,
    MatStepperModule
  ],
  exports: [
    InfoUnitStatusStepperComponent
  ]
})
export class InfoUnitStatusStepperModule { }
