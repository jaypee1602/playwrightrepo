import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { TranslateService } from '@ngx-translate/core';
import { SelectFilterMenuConfig } from '@teal-ui';
import { CanUseQueryParameter } from './can-query-parameter.mixin';
import { AccountSheetParams } from '../../account-sheets.interface';
import { signal } from '@angular/core';

type F = Pick<AccountSheetParams, 'credit'>;

export const TypeFilterConfig = (translate: TranslateService, queryParameter: QueryParameterService<F>) =>
  new SelectFilterMenuConfig({
    resetLabel: translate.instant('views.accountSheets.reset'),
    submitLabel: translate.instant('views.accountSheets.submit'),
    searchable: true,
    multiple: true,
    options: signal([
      { value: 'DEBIT', text: translate.instant('views.accountSheets.debit_credit.DEBIT') },
      { value: 'CREDIT', text: translate.instant('views.accountSheets.debit_credit.CREDIT') },
    ]),
    onReset: () => {
      queryParameter.setParam('credit', undefined);
    },
  });

export class TypeFilter extends CanUseQueryParameter<F> {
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
