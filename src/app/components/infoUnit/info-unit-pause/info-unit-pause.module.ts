import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {InfoUnitPauseContainer} from './info-unit-pause.container';
import {PauseDialogComponent} from './pause-dialog/pause-dialog.component';
import {ButtonModule} from '@app/components/button/button.module';
import {MatButtonModule, MatDialogModule} from '@angular/material';
import {TextareaFieldModule} from '@app/components/forms/textarea-field/textarea-field.module';

@NgModule({
  declarations: [
    InfoUnitPauseContainer,
    PauseDialogComponent
  ],
  entryComponents: [
    PauseDialogComponent
  ],
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    ButtonModule,
    TextareaFieldModule
  ],
  exports: [
    InfoUnitPauseContainer
  ]
})
export class InfoUnitPauseModule {
}
