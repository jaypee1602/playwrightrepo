import { SharedModule } from '@app/shared/shared.module';
import { NgModule } from '@angular/core';
import { ManualBookingFormModule } from '@app/shared/components/forms/manual-booking-form/manual-booking-form.module';
import { PositionsGridModule } from '@app/shared/components/positions-grid/positions-grid.module';
import { DateTypesModule } from '@app/shared/components/date-types/date-types.module';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { ManualBookingComponent } from './manual-booking.component';
import { JournalEntriesGridModule } from '../journal-entries-grid/journalEntries-grid.component.module';
import 'moment/locale/fr';
import 'moment/locale/de';
import 'moment/locale/es';

@NgModule({
  declarations: [ManualBookingComponent],
  imports: [
    SharedModule,
    RefObjectSelectModule,
    ManualBookingFormModule,
    PositionsGridModule,
    DateTypesModule,
    JournalEntriesGridModule,
  ],
})
export class ManualBookingModule {}
