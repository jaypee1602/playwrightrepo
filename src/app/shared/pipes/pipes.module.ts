import { NgModule } from '@angular/core';
import { RefObjectTypePipe } from '@app/shared/pipes/ref-object-type.pipe';
import { FinancialAssetNamePipe } from '@app/shared/pipes/financial-asset-name.pipe';
import { Iso8601DatePipe } from '@app/shared/pipes/iso8601-date.pipe';
import { IbanFormatPipe } from '@app/shared/pipes/iban-format.pipe';
import { TaxAccountLabelPipe } from './tax-account-label.pipe';
import { LocalizedCurrencyPipe } from './localized-currency.pipe';
import { LocalizedNumberPipe } from './localized-number.pipe';
import { CategoryNamePipe } from './category-name.pipe';
import { RefObjectNamePipe } from './ref-object-name.pipe';
import { PartnerNamePipe } from './partner-name.pipe';
import { AccountNamePipe } from './account-name.pipe';
import { AccountAliasNamePipe } from './account-alias-name.pipe';
import { DocumentIconNamePipe } from './document-icon-name.pipe';
import { UsersNamesPipe } from './users-names.pipe';
import { CostCenterNamePipe } from './cost-center-name.pipe';
import { StatusIconNamePipe } from './status-icon-name.pipe';
import { PartnerPanelNamePipe } from './partner-panel-name.pipe';
import { AccountNumberPipe } from './account-number.pipe';
import { PaymentAccountNamePipe } from './payment-account-name.pipe';
import { RefObjectNameByBankAccountIdPipe } from './ref-object-name-by-bank-account-id.pipe';
import { ImportMappingNamePipe } from './import-mapping-name.pipe';
import { JournalEntryTagPipe } from './journal-entry-tag.pipe';
import { LocalizedDatePipe } from './localized-date.pipe';
import { UserInitialsPipe } from './user-initials.pipe';
import { CardIbanPipe } from './card-iban.pipe';
import { BankAccountCurrencyPipe } from './bank-account-currency.pipe';
import { UserRightsPipe } from './user-rights.pipe';
import { PartnerIbanPipe } from './partner-iban.pipe';
import { DateTimePipe } from './date-time.pipe';
import { VatAccountLabelPipe } from './vat-account-label.pipe';
import { SumPipe } from './sum.pipe';
import { TranslateStatusPipe } from './translate-status.pipe';

import 'moment/locale/fr';
import 'moment/locale/de';
import 'moment/locale/es';

@NgModule({
  declarations: [
    LocalizedCurrencyPipe,
    LocalizedNumberPipe,
    LocalizedDatePipe,
    CategoryNamePipe,
    RefObjectNamePipe,
    FinancialAssetNamePipe,
    RefObjectTypePipe,
    PartnerNamePipe,
    AccountNamePipe,
    AccountAliasNamePipe,
    DocumentIconNamePipe,
    UsersNamesPipe,
    CostCenterNamePipe,
    StatusIconNamePipe,
    PartnerPanelNamePipe,
    AccountNumberPipe,
    PaymentAccountNamePipe,
    RefObjectNameByBankAccountIdPipe,
    ImportMappingNamePipe,
    JournalEntryTagPipe,
    TaxAccountLabelPipe,
    VatAccountLabelPipe,
    UserInitialsPipe,
    CardIbanPipe,
    BankAccountCurrencyPipe,
    UserRightsPipe,
    PartnerIbanPipe,
    DateTimePipe,
    SumPipe,
    TranslateStatusPipe,
    Iso8601DatePipe,
    IbanFormatPipe,
  ],
  exports: [
    LocalizedCurrencyPipe,
    LocalizedNumberPipe,
    LocalizedDatePipe,
    CategoryNamePipe,
    RefObjectNamePipe,
    FinancialAssetNamePipe,
    RefObjectTypePipe,
    PartnerNamePipe,
    AccountNamePipe,
    AccountAliasNamePipe,
    DocumentIconNamePipe,
    UsersNamesPipe,
    CostCenterNamePipe,
    StatusIconNamePipe,
    PartnerPanelNamePipe,
    AccountNumberPipe,
    PaymentAccountNamePipe,
    RefObjectNameByBankAccountIdPipe,
    ImportMappingNamePipe,
    JournalEntryTagPipe,
    TaxAccountLabelPipe,
    VatAccountLabelPipe,
    UserInitialsPipe,
    CardIbanPipe,
    BankAccountCurrencyPipe,
    UserRightsPipe,
    PartnerIbanPipe,
    DateTimePipe,
    SumPipe,
    TranslateStatusPipe,
    Iso8601DatePipe,
    IbanFormatPipe,
  ],
})
export class PipesModule {}
