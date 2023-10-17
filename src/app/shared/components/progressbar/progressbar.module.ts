import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CdkStepperModule } from '@angular/cdk/stepper';
import { TranslateModule } from '@ngx-translate/core';
import { ProgressbarComponent } from './progressbar.component';

@NgModule({
  declarations: [ProgressbarComponent],
  imports: [CommonModule, CdkStepperModule, TranslateModule],
  exports: [ProgressbarComponent],
})
export class ProgressbarModule {}
