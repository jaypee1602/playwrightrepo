import { NgModule } from '@angular/core';
import { MatNativeDateModule } from '@angular/material/core';
import { SharedModule } from '@app/shared/shared.module';
import { DateTypesComponent } from './date-types.component';
import 'moment/locale/fr';
import 'moment/locale/de';
import 'moment/locale/es';

@NgModule({
  declarations: [DateTypesComponent],
  imports: [SharedModule, MatNativeDateModule],
  exports: [DateTypesComponent],
})
export class DateTypesModule {}
