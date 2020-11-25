import {NgModule} from '@angular/core';
import {RefObjectSelectComponent} from './ref-object-select.component';
import {RefObjectSelectContainer} from './ref-object-select.container';
import {SharedModule} from '@app/shared/shared.module';

@NgModule({
  declarations: [
    RefObjectSelectComponent,
    RefObjectSelectContainer
  ],
  imports: [
    SharedModule
  ],
  exports: [
    RefObjectSelectComponent,
    RefObjectSelectContainer
  ]
})
export class RefObjectSelectModule {
}
