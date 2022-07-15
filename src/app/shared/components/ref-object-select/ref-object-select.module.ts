import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { RefObjectSelectComponent } from './ref-object-select.component';
import { RefObjectSelectContainer } from './ref-object-select.container';

@NgModule({
  declarations: [RefObjectSelectComponent, RefObjectSelectContainer],
  imports: [SharedModule],
  exports: [RefObjectSelectComponent, RefObjectSelectContainer],
})
export class RefObjectSelectModule {}
