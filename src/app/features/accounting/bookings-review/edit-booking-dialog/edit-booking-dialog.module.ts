import { NgModule } from '@angular/core';

import { MonthSelectModule } from '@app/shared/components/month-select/month-select.module';
import { NumberInputModule } from '@app/shared/components/number-input/number-input.module';
import { TaxAccountsSelectModule } from '@app/shared/components/tax-accounts-select/tax-accounts-select.module';
import { CostCentersSelectModule } from '@app/shared/components/cost-center-select/cost-centers-select.module';

import { SharedModule } from '@app/shared/shared.module';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';

import { MonthTabsComponent } from './month-tabs/month-tabs.component';

import { BookingDateHeaderComponent } from './booking-date-header/booking-date-header.component';
import { BookingInformationComponent } from './booking-information/booking-information.component';
import { BookingFilePreviewComponent } from './booking-file-preview/booking-file-preview.component';
import { BookingStatusHeaderComponent } from './booking-status-header/booking-status-header.component';
import { BookingCalculationComponent } from './booking-calculation/booking-calculation.component';

import { EditBookingDialogComponent } from './edit-booking-dialog.component';
import { PositionFormComponent } from './position-form/position-form.component';
import { PositionAccordionComponent } from './position-accordion/position-accordion.component';
import { HistoryInformationComponent } from './history-information/history-information.component';

import { GrossPipe } from './pipes/gross.pipe';
import { NoTaxAccountPipe } from './pipes/no-tax-account.pipe';
import { TaxQuotaPipe } from './pipes/tax-quota.pipe';
import { FileXmlPreviewComponent } from '@app/shared/components/file-xml-preview/file-xml-preview.component';
import { NgOptimizedImage } from '@angular/common';

@NgModule({
  declarations: [
    GrossPipe,
    NoTaxAccountPipe,
    MonthTabsComponent,
    PositionFormComponent,
    BookingDateHeaderComponent,
    EditBookingDialogComponent,
    PositionAccordionComponent,
    BookingCalculationComponent,
    BookingFilePreviewComponent,
    BookingInformationComponent,
    HistoryInformationComponent,
    BookingStatusHeaderComponent,
  ],
  imports: [
    SharedModule,
    NumberInputModule,
    MonthSelectModule,
    RefObjectSelectModule,
    CostCentersSelectModule,
    TaxAccountsSelectModule,
    TaxQuotaPipe,
    FileXmlPreviewComponent,
    NgOptimizedImage,
  ],
  exports: [
    GrossPipe,
    NoTaxAccountPipe,
    MonthTabsComponent,
    PositionFormComponent,
    BookingDateHeaderComponent,
    EditBookingDialogComponent,
    PositionAccordionComponent,
    BookingCalculationComponent,
    BookingFilePreviewComponent,
    BookingInformationComponent,
    HistoryInformationComponent,
    BookingStatusHeaderComponent,
  ],
})
export class EditBookingDialogModule {}
