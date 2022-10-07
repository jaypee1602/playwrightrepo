import { NgModule } from '@angular/core';
import { CostCentersSelectModule } from '@app/components/cost-center-select/cost-centers-select.module';
import { MonthSelectModule } from '@app/components/month-select/month-select.module';
import { NumberInputModule } from '@app/components/number-input/number-input.module';
import { TaxAccountsSelectModule } from '@app/components/tax-accounts-select/tax-accounts-select.module';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { SharedModule } from '@app/shared/shared.module';

import { BookingInformationComponent } from './booking-information/booking-information.component';
import { BookingStatusHeaderComponent } from './booking-status-header/booking-status-header.component';
import { EditBookingDialogComponent } from './edit-booking-dialog.component';
import { HistoryInformationComponent } from './history-information/history-information.component';
import { MonthTabsComponent } from './month-tabs/month-tabs.component';
import { PositionAccordionComponent } from './position-accordion/position-accordion.component';
import { PositionFormComponent } from './position-form/position-form.component';
import { BookingDateHeaderComponent } from './booking-date-header/booking-date-header.component';
import { BookingFilePreviewComponent } from './booking-file-preview /booking-file-preview .component';

@NgModule({
  declarations: [
    MonthTabsComponent,
    PositionFormComponent,
    BookingDateHeaderComponent,
    EditBookingDialogComponent,
    PositionAccordionComponent,
    BookingFilePreviewComponent,
    BookingInformationComponent,
    HistoryInformationComponent,
    BookingStatusHeaderComponent,
  ],
  imports: [
    SharedModule,
    RefObjectSelectModule,
    NumberInputModule,
    CostCentersSelectModule,
    MonthSelectModule,
    TaxAccountsSelectModule,
  ],
  exports: [
    MonthTabsComponent,
    PositionFormComponent,
    BookingDateHeaderComponent,
    EditBookingDialogComponent,
    PositionAccordionComponent,
    BookingFilePreviewComponent,
    BookingInformationComponent,
    HistoryInformationComponent,
    BookingStatusHeaderComponent,
  ],
})
export class EditBookingDialogModule {}
