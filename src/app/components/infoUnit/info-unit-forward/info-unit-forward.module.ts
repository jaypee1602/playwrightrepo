import { NgModule } from '@angular/core';
import { UsersSelectModule } from '@app/components/users-select/users-select.module';
import { TextareaFieldModule } from '@app/components/forms/textarea-field/textarea-field.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { ForwardDialogComponent } from './forward-dialog/forward-dialog.component';
import { InfoUnitForwardContainer } from './info-unit-forward.container';

@NgModule({
  declarations: [InfoUnitForwardContainer, ForwardDialogComponent],
  imports: [SharedModule, TextareaFieldModule, UsersSelectModule, TealUIModule, MatAutocompleteModule],
  exports: [InfoUnitForwardContainer],
})
export class InfoUnitForwardModule {}
