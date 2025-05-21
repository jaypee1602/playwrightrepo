import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { TranslateService } from '@ngx-translate/core';
import { DateFilterMenuConfig, DatePickerGranularity } from '@teal-ui';
import { formatISO, isValid } from 'date-fns';
import { AccountSheetParams } from '../../account-sheets.interface';
import { defaultParams } from '../../default-parameters';
import { dateParameter } from '../../utils';
import { CanUseQueryParameter } from './can-query-parameter.mixin';

type F = Pick<AccountSheetParams, 'minDocumentDate' | 'maxDocumentDate' | 'cursor' | 'pageType'>;

export const DocumentDateFilterConfig = (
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
        minDocumentDate: defaultParams.minDocumentDate,
        maxDocumentDate: defaultParams.maxDocumentDate,
      });
    },
  });

export class DocumentDateFilter extends CanUseQueryParameter<F> {
  get documentDate() {
    const minDocumentDate = dateParameter(this.queryParameter.getParam('minDocumentDate'));
    const maxDocumentDate = dateParameter(this.queryParameter.getParam('maxDocumentDate'));

    return [minDocumentDate, maxDocumentDate];
  }

  updateDocumentDate(value: Date | [Date, Date]) {
    if (value === null || value === undefined) {
      this.queryParameter.setParams({
        minDocumentDate: defaultParams.minDocumentDate,
        maxDocumentDate: defaultParams.maxDocumentDate,
        cursor: defaultParams.cursor,
        pageType: defaultParams.pageType,
      });
      return;
    }

    if (value instanceof Date && isValid(value)) {
      this.queryParameter.setParams({
        minDocumentDate: formatISO(value, { representation: 'date' }),
        maxDocumentDate: undefined,
        cursor: defaultParams.cursor,
        pageType: defaultParams.pageType,
      });
      return;
    }

    if (value instanceof Date && !isValid(value)) {
      this.queryParameter.setParams({
        minDocumentDate: undefined,
        maxDocumentDate: undefined,
        cursor: defaultParams.cursor,
        pageType: defaultParams.pageType,
      });
      return;
    }

    if (Array.isArray(value) && value.length >= 2) {
      this.queryParameter.setParams({
        minDocumentDate: isValid(value[0]) ? formatISO(value[0], { representation: 'date' }) : undefined,
        maxDocumentDate: isValid(value[1]) ? formatISO(value[1], { representation: 'date' }) : undefined,
        cursor: defaultParams.cursor,
        pageType: defaultParams.pageType,
      });
      return;
    }
  }
}
