import { NgModule } from '@angular/core';
import { TextareaFieldModule } from '@app/shared/components/forms/textarea-field/textarea-field.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { InfoUnitPauseContainer } from './info-unit-pause.container';
import { PauseDialogComponent } from './pause-dialog/pause-dialog.component';

@NgModule({
  declarations: [InfoUnitPauseContainer, PauseDialogComponent],
  imports: [SharedModule, TextareaFieldModule, TealUIModule],
  exports: [InfoUnitPauseContainer],
})
export class InfoUnitPauseModule {}
