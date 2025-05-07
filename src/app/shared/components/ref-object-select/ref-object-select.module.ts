import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { RefObjectSelectComponent } from './ref-object-select.component';
import { RefObjectSelectContainerComponent } from './ref-object-select.container';

@NgModule({
  declarations: [RefObjectSelectComponent, RefObjectSelectContainerComponent],
  imports: [SharedModule],
  exports: [RefObjectSelectComponent, RefObjectSelectContainerComponent],
})
export class RefObjectSelectModule {}
