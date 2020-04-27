import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ScheduleGridComponent} from './schedule-grid.component';
import {MatButtonModule, MatIconModule, MatInputModule, MatTableModule} from '@angular/material';
import {ButtonModule} from '@app/components/button/button.module';

@NgModule({
  declarations: [
    ScheduleGridComponent
  ],
  imports: [
    CommonModule,
    MatTableModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    ButtonModule
  ],
  exports: [
    ScheduleGridComponent
  ]
})
export class ScheduleGridModule {
}
