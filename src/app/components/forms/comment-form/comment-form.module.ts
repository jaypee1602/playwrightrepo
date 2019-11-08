import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {CommentFormComponent} from './comment-form.component';
import {MatInputModule, MatButtonModule, MatIconModule} from '@angular/material';
import {FormsModule} from '@angular/forms';

@NgModule({
  declarations: [
    CommentFormComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  exports: [
    CommentFormComponent
  ]
})
export class CommentFormModule {
}
