import {NgModule} from '@angular/core';
import {DateTypesComponent} from './date-types.component';
import {MatNativeDateModule} from '@angular/material/core';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    DateTypesComponent
  ],
  imports: [
    SharedModule,
    MatNativeDateModule
  ],
  exports: [
    DateTypesComponent
  ]
})
export class DateTypesModule {
}
