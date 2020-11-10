import {NgModule} from '@angular/core';
import {InfoUnitForwardContainer} from './info-unit-forward.container';
import {ButtonModule} from '@app/components/button/button.module';
import {ForwardDialogComponent} from './forward-dialog/forward-dialog.component';
import {UsersSelectModule} from '@app/components/users-select/users-select.module';
import {TextareaFieldModule} from '@app/components/forms/textarea-field/textarea-field.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    InfoUnitForwardContainer,
    ForwardDialogComponent
  ],
  entryComponents: [
    ForwardDialogComponent
  ],
  imports: [
    SharedModule,
    ButtonModule,
    TextareaFieldModule,
    UsersSelectModule
  ],
  exports: [
    InfoUnitForwardContainer
  ]
})
export class InfoUnitForwardModule {
}
