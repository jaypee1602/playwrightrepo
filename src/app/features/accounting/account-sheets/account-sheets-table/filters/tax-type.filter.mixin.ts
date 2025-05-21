import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { TranslateService } from '@ngx-translate/core';
import { SelectFilterMenuConfig, TealUISelectOption } from '@teal-ui';
import { AccountSheetParams } from '../../account-sheets.interface';
import { defaultParams } from '../../default-parameters';
import { CanUseQueryParameter } from './can-query-parameter.mixin';
import { signal } from '@angular/core';

type F = Pick<AccountSheetParams, 'taxType' | 'cursor' | 'pageType'>;

const options: TealUISelectOption[] = [
  { value: 'NONE', text: 'keine' },
  { value: '0', text: '0%' },
  { value: '7', text: '7%' },
  { value: '19', text: '19%' },
  { value: 'RC19', text: 'RC 19%' },
  { value: 'RC7', text: 'RC 7%' },
  { value: 'IG19', text: 'IG Erw 19%' },
  { value: 'IG7', text: 'IG Erw 7%' },
];

export const TaxTypeFilterConfig = (translate: TranslateService, queryParameter: QueryParameterService<F>) =>
  new SelectFilterMenuConfig({
    resetLabel: translate.instant('views.accountSheets.reset'),
    submitLabel: translate.instant('views.accountSheets.submit'),
    searchable: true,
    multiple: true,
    options: signal(options),
    onReset: () => {
      queryParameter.setParam('taxType', defaultParams.taxType);
    },
  });

export class TaxTypeFilter extends CanUseQueryParameter<F> {
  get taxType() {
    return this.queryParameter.getParam('taxType');
  }

  updateTaxType(value: string[]) {
    this.queryParameter.setParams({
      taxType: value.length > 0 ? value : undefined,
      cursor: defaultParams.cursor,
      pageType: defaultParams.pageType,
    });
  }
}
