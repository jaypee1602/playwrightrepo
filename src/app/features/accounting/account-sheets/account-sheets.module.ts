import { NgOptimizedImage } from '@angular/common';
import { NgModule } from '@angular/core';
import { MatTableModule } from '@angular/material/table'

import { DateTypesModule } from '@app/shared/components/date-types/date-types.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';

import { AccountSheetsTableComponent } from './account-sheets-table/account-sheets-table.component';
import { AccountSheetsComponent } from './account-sheets.component';
import { AccountSheetsSummaryComponent } from './account-sheets-summary/account-sheets-summary.component';
import { AccountSheetsTitleComponent } from './account-sheets-title/account-sheets-title.component';
import { AccountSheetsSelectedSummaryComponent } from './account-sheets-selected-summary/account-sheets-selected-summary.component';
import { AccountSheetsFooterComponent } from './account-sheets-footer/account-sheets-footer.component';
import { AccountSheetsNavigatorComponent } from './account-sheets-navigator/account-sheets-navigator.component';
import { AccountSheetsStatusComponent } from './account-sheets-status/account-sheets-status.component';

@NgModule({
    declarations: [
        AccountSheetsComponent,
        AccountSheetsTableComponent,
        AccountSheetsSummaryComponent,
        AccountSheetsSelectedSummaryComponent,
        AccountSheetsTitleComponent,
        AccountSheetsFooterComponent,
        AccountSheetsNavigatorComponent,
        AccountSheetsStatusComponent,
    ],
    imports: [
        NgOptimizedImage,
        SharedModule,
        DateTypesModule,
        TealUIModule,
        MatTableModule,
    ],
    exports: [
        AccountSheetsComponent,
        AccountSheetsTableComponent,
        AccountSheetsSummaryComponent,
        AccountSheetsSelectedSummaryComponent,
        AccountSheetsTitleComponent,
        AccountSheetsFooterComponent,
        AccountSheetsNavigatorComponent,
        AccountSheetsStatusComponent,
    ],
})
export class AccountSheetsModule { }
