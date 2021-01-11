import { ButtonComponent } from './button/button.component';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule, MatDialogModule, MatTooltipModule, MatIconModule } from '@angular/material';
import { ConfirmDialogComponent } from './confirm-dialog/confirm-dialog.component';
import {RequestNotificationComponent} from './notifications/request-notification/request-notification.component';
import {WidgetNotificationComponent} from './notifications/widget-notification/widget-notification.component';

import {MatProgressBarModule} from '@angular/material';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';

const COMPONENTS_TO_EXPORT = [
  ConfirmDialogComponent,
  ButtonComponent,
  WidgetNotificationComponent,
  RequestNotificationComponent,
];

@NgModule({
  declarations: [...COMPONENTS_TO_EXPORT],
  exports: [...COMPONENTS_TO_EXPORT],
  entryComponents: [WidgetNotificationComponent, RequestNotificationComponent],
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    RouterModule,
    MatProgressBarModule,
    MatTooltipModule,
    MatIconModule,
    MatProgressSpinnerModule,
  ],
})
export class ComponentsModule {}
