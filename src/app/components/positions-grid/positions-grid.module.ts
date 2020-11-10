import {NgModule} from '@angular/core';
import {PositionsGridComponent} from './positions-grid.component';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    PositionsGridComponent
  ],
  imports: [
    SharedModule
  ],
  exports: [
    PositionsGridComponent
  ]
})
export class PositionsGridModule {
}
