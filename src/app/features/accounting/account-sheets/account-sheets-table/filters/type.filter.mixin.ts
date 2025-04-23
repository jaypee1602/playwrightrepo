import { SelectFilterMenuConfig } from '@teal-ui';
import { CanUseQueryParameter } from './can-query-parameter.mixin';
import { TranslateService } from '@ngx-translate/core';
import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { AccountSheetParams } from '../../account-sheets.interface';

export const TypeFilterConfig = (
  translate: TranslateService,
  queryParameter: QueryParameterService<AccountSheetParams>,
) =>
  new SelectFilterMenuConfig({
    resetLabel: translate.instant('views.accountSheets.reset'),
    submitLabel: translate.instant('views.accountSheets.submit'),
    searchable: true,
    multiple: true,
    options: {
      DEBIT: translate.instant('views.accountSheets.debit_credit.DEBIT'),
      CREDIT: translate.instant('views.accountSheets.debit_credit.CREDIT'),
    },
    onReset: () => {
      queryParameter.setParam('credit', undefined);
    },
  });

export class TypeFilter<T> extends CanUseQueryParameter<T> {
  get type() {
    return this.queryParameter.getParam('credit');
  }

  updateType(value: string[]) {
    if (value.length > 0) {
      this.queryParameter.setParam('credit', value);
    } else {
      this.queryParameter.setParam('credit', undefined);
    }
  }
}
