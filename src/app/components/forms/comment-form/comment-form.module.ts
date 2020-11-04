
import {NgModule} from '@angular/core';
import {CommentFormComponent} from './comment-form.component';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    CommentFormComponent
  ],
  imports: [
    SharedModule
  ],
  exports: [
    CommentFormComponent
  ]
})
export class CommentFormModule {
}
