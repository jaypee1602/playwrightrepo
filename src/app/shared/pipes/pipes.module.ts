import {NgModule} from '@angular/core';
import {CustomCurrencyPipe} from './custom-currency.pipe';
import {CategoryNamePipe} from './category-name.pipe';
import {RefObjectNamePipe} from './ref-object-name.pipe';
import {PartnerNamePipe} from './partner-name.pipe';
import {AccountNamePipe} from './account-name.pipe';
import {DocumentIconNamePipe} from './document-icon-name.pipe';
import {UsersNamesPipe} from './users-names.pipe';
import {CostCenterNamePipe} from './cost-center-name.pipe';
import {StatusIconNamePipe} from './status-icon-name.pipe';
import {PartnerPanelNamePipe} from './partner-panel-name.pipe';

@NgModule({
  declarations: [
    CustomCurrencyPipe,
    CategoryNamePipe,
    RefObjectNamePipe,
    PartnerNamePipe,
    AccountNamePipe,
    DocumentIconNamePipe,
    UsersNamesPipe,
    CostCenterNamePipe,
    StatusIconNamePipe,
    PartnerPanelNamePipe
  ],
  exports: [
    CustomCurrencyPipe,
    CategoryNamePipe,
    RefObjectNamePipe,
    PartnerNamePipe,
    AccountNamePipe,
    DocumentIconNamePipe,
    UsersNamesPipe,
    CostCenterNamePipe,
    StatusIconNamePipe,
    PartnerPanelNamePipe
  ]
})
export class PipesModule { }
