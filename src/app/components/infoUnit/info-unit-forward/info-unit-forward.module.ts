import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {InfoUnitForwardContainer} from './info-unit-forward.container';
import {ButtonModule} from '@app/components/button/button.module';
import {ForwardDialogComponent} from './forward-dialog/forward-dialog.component';
import {MatButtonModule, MatDialogModule} from '@angular/material';
import {ReactiveFormsModule} from '@angular/forms';
import {CommentFormModule} from '@app/components/forms/comment-form/comment-form.module';
import {UsersSelectModule} from '@app/components/users-select/users-select.module';

@NgModule({
  declarations: [
    InfoUnitForwardContainer,
    ForwardDialogComponent
  ],
  entryComponents: [
    ForwardDialogComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    ButtonModule,
    CommentFormModule,
    UsersSelectModule
  ],
  exports: [
    InfoUnitForwardContainer
  ]
})
export class InfoUnitForwardModule {
}
