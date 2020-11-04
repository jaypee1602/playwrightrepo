import {NgModule} from '@angular/core';
import {RefObjectSelectComponent} from './ref-object-select.component';
import {RefObjectSelectContainer} from './ref-object-select.container';
import {ButtonModule} from '@app/components/button/button.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    RefObjectSelectComponent,
    RefObjectSelectContainer
  ],
  imports: [
    SharedModule,
    ButtonModule
  ],
  exports: [
    RefObjectSelectComponent,
    RefObjectSelectContainer
  ]
})
export class RefObjectSelectModule {
}
