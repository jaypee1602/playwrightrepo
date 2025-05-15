import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { TranslateService } from '@ngx-translate/core';
import { StringFilterMenuConfig } from '@teal-ui';
import { defaultParams } from '../../default-parameters';
import { CanUseQueryParameter } from './can-query-parameter.mixin';
import { AccountSheetParams } from '../../account-sheets.interface';

type F = Pick<AccountSheetParams, 'invoiceName' | 'cursor' | 'pageType'>;

export const InvoiceNameFilterConfig = (
  translate: TranslateService,
  queryParameter: QueryParameterService<F>,
) =>
  new StringFilterMenuConfig({
    resetLabel: translate.instant('views.accountSheets.reset'),
    submitLabel: translate.instant('views.accountSheets.submit'),
    onReset: () => {
      queryParameter.setParams({
        invoiceName: defaultParams.invoiceName,
      });
    },
  });

export class InvoiceNameFilter extends CanUseQueryParameter<F> {
  get invoiceName() {
    return this.queryParameter.getParam('invoiceName');
  }

  updateInvoiceName(value: string) {
    this.queryParameter.setParams({
      invoiceName: value.length > 0 ? value : undefined,
      cursor: defaultParams.cursor,
      pageType: defaultParams.pageType,
    });
  }
}
