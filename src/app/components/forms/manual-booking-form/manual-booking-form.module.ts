import { SharedModule } from '@app/shared/shared.module';
import { NgModule } from '@angular/core';
import { ManualBookingFormComponent } from './manual-booking-form.component';
import { AccountsSelectModule } from '../../accounts-select/accounts-select.module';
import { JournalEntryPositionsSidesModule } from '../../journal-entry-positions-sides/journal-entry-positions-sides.module';
import { CostCentersSelectModule } from '@app/components/cost-center-select/cost-centers-select.module';
import { NumberInputModule } from '@app/components/number-input/number-input.module';
import { MonthSelectModule } from '@app/components/month-select/month-select.module';

@NgModule({
  declarations: [
    ManualBookingFormComponent
  ],
  imports: [
    CostCentersSelectModule,
    AccountsSelectModule,
    NumberInputModule,
    MonthSelectModule,
    JournalEntryPositionsSidesModule,
    SharedModule
  ],
  exports: [
    ManualBookingFormComponent
  ]
})
export class ManualBookingFormModule { }
