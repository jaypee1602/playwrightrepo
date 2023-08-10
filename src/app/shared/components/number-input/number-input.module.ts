import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { NumberInputComponent } from './number-input.component';

@NgModule({
  declarations: [NumberInputComponent],
  imports: [SharedModule],
  exports: [NumberInputComponent],
})
export class NumberInputModule {}
