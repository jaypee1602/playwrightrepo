import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { PositionsGridComponent } from './positions-grid.component';

@NgModule({
  declarations: [PositionsGridComponent],
  imports: [SharedModule],
  exports: [PositionsGridComponent],
})
export class PositionsGridModule {}
