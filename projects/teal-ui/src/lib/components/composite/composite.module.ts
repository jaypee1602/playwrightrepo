import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { TealUICursorPaginatorComponent } from './cursor-paginator/cursor-paginator.component';
import { TealUIDatePickerComponent } from './date-picker/date-picker.component';
import { TealUILimitSelectComponent } from './limit-select/limit-select.component';
import { TealUIOrderSelectComponent } from './order-select/order-select.component';
import { TealUIToastComponent } from './toast-notification/toast-notification.component';

const components = [
  TealUICursorPaginatorComponent,
  TealUILimitSelectComponent,
  TealUIOrderSelectComponent,
  TealUIToastComponent,
  TealUIDatePickerComponent,
];

@NgModule({
  imports: [CommonModule, ...components],
  exports: [...components],
})
export class TealUICompositeComponentsModule {}
