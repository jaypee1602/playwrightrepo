import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ValidationErrorDirective } from './validation-error/validation-error.directive';
import { MaskDateDirective } from './mask-date/mask-date.directive';
import { AppDragDropDirective } from './app-drag-drop/app-drag-drop.directive';
import { CommaToDecimalDirective } from './comma-to-decimal/comma-to-decimal.directive';

const DIRECTIVES_TO_EXPORT = [
  // ValidationErrorDirective,
  MaskDateDirective,
  AppDragDropDirective,
  CommaToDecimalDirective,
];

@NgModule({
  declarations: [...DIRECTIVES_TO_EXPORT],
  exports: [...DIRECTIVES_TO_EXPORT],
  imports: [CommonModule],
})
export class DirectivesModule {}
