import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MaskDateDirective} from '@app/core/directives/mask-date.directive';

@NgModule({
  declarations: [
    MaskDateDirective
  ],
  imports: [
    CommonModule
  ],
  exports: [
    MaskDateDirective
  ]
})
export class DirectivesModule {

}
