import { NgModule } from '@angular/core';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { TextareaFieldModule } from '@app/shared/components/forms/textarea-field/textarea-field.module';
import { UsersSelectModule } from '@app/shared/components/users-select/users-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { ForwardDialogComponent } from './forward-dialog/forward-dialog.component';

@NgModule({
  declarations: [ForwardDialogComponent],
  imports: [SharedModule, TextareaFieldModule, UsersSelectModule, TealUIModule, MatAutocompleteModule],
  exports: [],
})
export class InfoUnitForwardModule {}
