import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaxInputValueDirective } from '@app/shared/directives/max-input-value/max-input-value.directive';
import { LazyLoadScrollDirective } from '@app/shared/directives/scroll-lazy-load/scroll.directive';
import { ValidationErrorDirective } from './validation-error/validation-error.directive';
import { AppDragDropDirective } from './app-drag-drop/app-drag-drop.directive';
import { CommaToDecimalDirective } from './comma-to-decimal/comma-to-decimal.directive';
import { ClickOutsideDirective } from './click-outside/click-outside.directive';
import { DisableControlDirective } from './disable-control/disable-control.directive';
import { AvatarColorDirective } from './avatar-color/avatar-color.directive';
import { ImportBankDirective } from './import-bank/import-bank.directive';
import { ReactiveFormGroupDirective } from './reactive-form/reactive-form-group.directive';
import { ReactiveInputDirective } from './reactive-form/reactive-input.directive';
import { BookingReviewTagDirective } from './booking-review-tag/booking-review-tag.directive';
import { TooltipDirective } from './tooltip/tooltip.directive';
import { RestrictInputDirective } from './restrict-input/restrict-input.directive';
import { AccountSelectDirective } from './select-booking-accounts/account-select.directive';
import { TaxAccountChangeDirective } from './select-booking-accounts/tax-account-change.directive';
import { CalculateAmountsDirective } from './select-booking-accounts/calculate-amounts.directive';
import { ChangeBetragDirective } from './select-booking-accounts/change-betrag.directive';

const DIRECTIVES_TO_EXPORT = [
  ValidationErrorDirective,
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
  TooltipDirective,
  LazyLoadScrollDirective,
  RestrictInputDirective,
  AccountSelectDirective,
  TaxAccountChangeDirective,
  CalculateAmountsDirective,
  ChangeBetragDirective,
];

@NgModule({
  declarations: [...DIRECTIVES_TO_EXPORT],
  exports: [...DIRECTIVES_TO_EXPORT],
  imports: [CommonModule],
})
export class DirectivesModule {}
