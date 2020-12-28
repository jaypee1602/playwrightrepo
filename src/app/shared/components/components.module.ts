import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule, MatDialogModule } from '@angular/material';
import { ConfirmDialogComponent } from './confirm-dialog/confirm-dialog.component';
import { NotificationsModule } from './notifications/notifications.module';

const COMPONENTS_TO_EXPORT = [
  ConfirmDialogComponent,
];

@NgModule({
  declarations: [...COMPONENTS_TO_EXPORT],
  exports: [...COMPONENTS_TO_EXPORT],
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    RouterModule,
    NotificationsModule
  ],
})
export class ComponentsModule {}
