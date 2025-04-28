import { TAX_ACCOUNT_GROUP_ID_TO_LABEL } from '@app/shared/constants';
import { TaxAccountType } from '@app/shared/models';
import { TranslateService } from '@ngx-translate/core';
import { SelectFilterMenuConfig } from '@teal-ui';
import { CanUseQueryParameter } from './can-query-parameter.mixin';
import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { AccountSheetParams } from '../../account-sheets.interface';
import { defaultParams } from '../../default-parameters';

const options = {
  NONE: 'keine',
  0: '0%',
  7: '7%',
  19: '19%',
  RC19: 'RC 19%',
  RC7: 'RC 7%',
  IG19: 'IG Erw 19%',
  IG7: 'IG Erw 7%',
};

export const TaxTypeFilterConfig = (
  translate: TranslateService,
  queryParameter: QueryParameterService<AccountSheetParams>,
) =>
  new SelectFilterMenuConfig({
    resetLabel: translate.instant('views.accountSheets.reset'),
    submitLabel: translate.instant('views.accountSheets.submit'),
    searchable: true,
    multiple: true,
    options,
    onReset: () => {
      queryParameter.setParam('taxType', defaultParams.taxType);
    },
  });

export class TaxTypeFilter<T> extends CanUseQueryParameter<T> {
  get taxType() {
    return this.queryParameter.getParam('taxType');
  }

  updateTaxType(value: string[]) {
    if (value.length > 0) {
      this.queryParameter.setParam('taxType', value);
    } else {
      this.queryParameter.setParam('taxType', undefined);
    }
  }
}
