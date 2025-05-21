import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { TranslateService } from '@ngx-translate/core';
import { DateFilterMenuConfig, DatePickerGranularity } from '@teal-ui';
import { formatISO, isValid } from 'date-fns';
import { AccountSheetParams } from '../../account-sheets.interface';
import { defaultParams } from '../../default-parameters';
import { dateParameter } from '../../utils';
import { CanUseQueryParameter } from './can-query-parameter.mixin';

type F = Pick<AccountSheetParams, 'minUstvaDate' | 'maxUstvaDate' | 'cursor' | 'pageType'>;

export const UstvaDateFilterConfig = (
  translate: TranslateService,
  queryParameter: QueryParameterService<F>,
) =>
  new DateFilterMenuConfig({
    locale: translate.currentLang,
    resetLabel: translate.instant('views.accountSheets.reset'),
    submitLabel: translate.instant('views.accountSheets.submit'),
    range: true,
    maxGranularity: DatePickerGranularity.Day,
    onReset: () => {
      queryParameter.setParams({
        minUstvaDate: defaultParams.minUstvaDate,
        maxUstvaDate: defaultParams.maxUstvaDate,
      });
    },
  });

export class UstvaDateFilter extends CanUseQueryParameter<F> {
  get ustvaDate() {
    const minUstvaDate = dateParameter(
      this.queryParameter.getParam('minUstvaDate'),
      defaultParams.minUstvaDate,
    );
    const maxUstvaDate = dateParameter(
      this.queryParameter.getParam('maxUstvaDate'),
      defaultParams.maxUstvaDate,
    );

    return [minUstvaDate, maxUstvaDate];
  }

  updateUstvaDate(value: Date | [Date, Date]) {
    if (value === null || value === undefined) {
      this.queryParameter.setParams({
        minUstvaDate: defaultParams.minUstvaDate,
        maxUstvaDate: defaultParams.maxUstvaDate,
        cursor: defaultParams.cursor,
        pageType: defaultParams.pageType,
      });
      return;
    }

    if (value instanceof Date && isValid(value)) {
      this.queryParameter.setParams({
        minUstvaDate: formatISO(value, { representation: 'date' }),
        maxUstvaDate: undefined,
        cursor: defaultParams.cursor,
        pageType: defaultParams.pageType,
      });
      return;
    }

    if (value instanceof Date && !isValid(value)) {
      this.queryParameter.setParams({
        minUstvaDate: undefined,
        maxUstvaDate: undefined,
        cursor: defaultParams.cursor,
        pageType: defaultParams.pageType,
      });
      return;
    }

    if (Array.isArray(value) && value.length >= 2) {
      this.queryParameter.setParams({
        minUstvaDate: isValid(value[0]) ? formatISO(value[0], { representation: 'date' }) : undefined,
        maxUstvaDate: isValid(value[1]) ? formatISO(value[1], { representation: 'date' }) : undefined,
        cursor: defaultParams.cursor,
        pageType: defaultParams.pageType,
      });
      return;
    }
  }
}
