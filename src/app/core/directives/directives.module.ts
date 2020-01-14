import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MaskDateDirective} from '@app/core/directives/mask-date.directive';
import {AppDragDropDirective} from '@app/core/directives/app-drag-drop.directive';

@NgModule({
  declarations: [
    MaskDateDirective,
    AppDragDropDirective
  ],
  imports: [
    CommonModule
  ],
  exports: [
    MaskDateDirective,
    AppDragDropDirective
  ]
})
export class DirectivesModule {

}
