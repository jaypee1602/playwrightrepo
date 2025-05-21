import { NumberFilterMenuConfig } from '@teal-ui';
import { CanUseQueryParameter } from './can-query-parameter.mixin';
import { TranslateService } from '@ngx-translate/core';
import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { AccountSheetParams } from '../../account-sheets.interface';
import { defaultParams } from '../../default-parameters';

type F = Pick<AccountSheetParams, 'minAmount' | 'maxAmount' | 'cursor' | 'pageType'>;

export const AmountFilterConfig = (translate: TranslateService, queryParameter: QueryParameterService<F>) =>
  new NumberFilterMenuConfig({
    resetLabel: translate.instant('views.accountSheets.reset'),
    submitLabel: translate.instant('views.accountSheets.submit'),
    placeholder: translate.instant('views.accountSheets.amount.amount'),
    minPlaceholder: translate.instant('views.accountSheets.amount.min'),
    maxPlaceholder: translate.instant('views.accountSheets.amount.max'),
    unit: '€',
    min: 0,
    onReset: () => {
      queryParameter.setParams({
        minAmount: defaultParams.minAmount,
        maxAmount: defaultParams.maxAmount,
      });
    },
  });

export class AmountFilter extends CanUseQueryParameter<F> {
  get amount() {
    return [this.queryParameter.getParam('minAmount'), this.queryParameter.getParam('maxAmount')];
  }

  updateAmount(value: number[]) {
    if (value.length === 2) {
      this.queryParameter.setParams({
        minAmount: value[0],
        maxAmount: value[1],
        cursor: defaultParams.cursor,
        pageType: defaultParams.pageType,
      });
      return;
    }

    if (value.length === 1) {
      this.queryParameter.setParams({
        minAmount: value[0],
        cursor: defaultParams.cursor,
        pageType: defaultParams.pageType,
      });
      return;
    }

    if (value.length === 0) {
      this.queryParameter.setParams({
        minAmount: undefined,
        maxAmount: undefined,
        cursor: defaultParams.cursor,
        pageType: defaultParams.pageType,
      });
      return;
    }
  }
}
