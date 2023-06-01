import { CdkStepperModule } from '@angular/cdk/stepper';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ProgressbarComponent } from './progressbar.component';

@NgModule({
  declarations: [ProgressbarComponent],
  imports: [CommonModule, CdkStepperModule],
  exports: [ProgressbarComponent],
})
export class ProgressbarModule {}
