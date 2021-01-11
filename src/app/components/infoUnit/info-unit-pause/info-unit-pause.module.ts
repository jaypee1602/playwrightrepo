import {NgModule} from '@angular/core';
import {InfoUnitPauseContainer} from './info-unit-pause.container';
import {PauseDialogComponent} from './pause-dialog/pause-dialog.component';
import {TextareaFieldModule} from '@app/components/forms/textarea-field/textarea-field.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    InfoUnitPauseContainer,
    PauseDialogComponent
  ],
  entryComponents: [
    PauseDialogComponent
  ],
  imports: [
    SharedModule,
    TextareaFieldModule
  ],
  exports: [
    InfoUnitPauseContainer
  ]
})
export class InfoUnitPauseModule {
}
