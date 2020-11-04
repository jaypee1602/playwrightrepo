import {NgModule} from '@angular/core';
import {InfoUnitStatusStepperComponent} from './info-unit-status-stepper.component';
import {MatStepperModule} from '@angular/material';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    InfoUnitStatusStepperComponent
  ],
  imports: [
    SharedModule,
    MatStepperModule
  ],
  exports: [
    InfoUnitStatusStepperComponent
  ]
})
export class InfoUnitStatusStepperModule {
}
