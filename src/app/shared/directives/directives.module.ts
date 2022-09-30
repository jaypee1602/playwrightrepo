import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaxInputValueDirective } from '@app/shared/directives/max-input-value/max-input-value.directive';
import { ValidationErrorDirective } from './validation-error/validation-error.directive';
import { MaskDateDirective } from './mask-date/mask-date.directive';
import { AppDragDropDirective } from './app-drag-drop/app-drag-drop.directive';
import { CommaToDecimalDirective } from './comma-to-decimal/comma-to-decimal.directive';
import { ClickOutsideDirective } from './click-outside/click-outside.directive';
import { DisableControlDirective } from './disable-control/disable-control.directive';
import { AvatarColorDirective } from './avatar-color/avatar-color.directive';
import { ImportBankDirective } from './import-bank/import-bank.directive';
import { ReactiveFormGroupDirective } from './reactive-form/reactive-form-group.directive';
import { ReactiveInputDirective } from './reactive-form/reactive-input.directive';
import { BookingReviewTagDirective } from './booking-review-tag/booking-review-tag.directive';

const DIRECTIVES_TO_EXPORT = [
  ValidationErrorDirective,
  MaskDateDirective,
  AppDragDropDirective,
  CommaToDecimalDirective,
  ClickOutsideDirective,
  MaxInputValueDirective,
  DisableControlDirective,
  AvatarColorDirective,
  ImportBankDirective,
  ReactiveFormGroupDirective,
  ReactiveInputDirective,
  BookingReviewTagDirective,
];

@NgModule({
  declarations: [...DIRECTIVES_TO_EXPORT],
  exports: [...DIRECTIVES_TO_EXPORT],
  imports: [CommonModule],
})
export class DirectivesModule {}
