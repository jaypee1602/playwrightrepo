import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MatButtonModule, MatDialogModule} from '@angular/material';
import {ForwardDialogComponent} from './forward-dialog.component';
import {UsersSelectModule} from '@app/components/users-select/users-select.module';
import {CommentFormModule} from '@app/components/forms/comment-form/comment-form.module';

@NgModule({
  declarations: [
    ForwardDialogComponent
  ],
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    UsersSelectModule,
    CommentFormModule
  ],
  exports: [
    ForwardDialogComponent
  ]
})
export class ForwardDialogModule {
}
