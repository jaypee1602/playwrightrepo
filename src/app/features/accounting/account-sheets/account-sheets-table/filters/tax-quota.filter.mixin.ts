import { NumberFilterMenuConfig } from '@teal-ui';
import { CanUseQueryParameter } from './can-query-parameter.mixin';
import { TranslateService } from '@ngx-translate/core';
import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { AccountSheetParams } from '../../account-sheets.interface';
import { defaultParams } from '../../default-parameters';

type F = Pick<AccountSheetParams, 'minTaxQuota' | 'maxTaxQuota' | 'cursor' | 'pageType'>;

export const TaxQuotaFilterConfig = (translate: TranslateService, queryParameter: QueryParameterService<F>) =>
  new NumberFilterMenuConfig({
    resetLabel: translate.instant('views.accountSheets.reset'),
    submitLabel: translate.instant('views.accountSheets.submit'),
    placeholder: translate.instant('views.accountSheets.taxQuota.taxQuota'),
    minPlaceholder: translate.instant('views.accountSheets.taxQuota.min'),
    maxPlaceholder: translate.instant('views.accountSheets.taxQuota.max'),
    unit: '%',
    min: 0,
    max: 100,
    onReset: () => {
      queryParameter.setParams({
        minTaxQuota: defaultParams.minTaxQuota,
        maxTaxQuota: defaultParams.maxTaxQuota,
      });
    },
  });

export class TaxQuotaFilter extends CanUseQueryParameter<F> {
  get taxQuota() {
    return [this.queryParameter.getParam('minTaxQuota'), this.queryParameter.getParam('maxTaxQuota')];
  }

  updateTaxQuota(value: number[]) {
    if (value.length === 2) {
      this.queryParameter.setParams({
        minTaxQuota: value[0],
        maxTaxQuota: value[1],
        cursor: defaultParams.cursor,
        pageType: defaultParams.pageType,
      });
      return;
    }

    if (value.length === 1) {
      this.queryParameter.setParams({
        minTaxQuota: value[0],
        cursor: defaultParams.cursor,
        pageType: defaultParams.pageType,
      });
      return;
    }

    if (value.length === 0) {
      this.queryParameter.setParams({
        minTaxQuota: undefined,
        maxTaxQuota: undefined,
        cursor: defaultParams.cursor,
        pageType: defaultParams.pageType,
      });
      return;
    }
  }
}
