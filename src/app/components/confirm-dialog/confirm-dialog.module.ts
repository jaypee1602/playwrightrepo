import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ConfirmDialogComponent} from './confirm-dialog.component';
import {MatButtonModule, MatDialogModule} from '@angular/material';
import {RouterModule} from '@angular/router';

@NgModule({
  declarations: [
    ConfirmDialogComponent
  ],
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    RouterModule
  ],
  exports: [
    ConfirmDialogComponent
  ]
})
export class ConfirmDialogModule {
}
