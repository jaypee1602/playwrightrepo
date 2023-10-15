import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CdkStepperModule } from '@angular/cdk/stepper';
import { ProgressbarComponent } from './progressbar.component';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  declarations: [ProgressbarComponent],
  imports: [CommonModule, CdkStepperModule, TranslateModule],
  exports: [ProgressbarComponent],
})
export class ProgressbarModule {}

