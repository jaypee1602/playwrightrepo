import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { TranslateService } from '@ngx-translate/core';
import { DateFilterMenuConfig, DatePickerGranularity } from '@teal-ui';
import { formatISO, isValid } from 'date-fns';
import { AccountSheetParams } from '../../account-sheets.interface';
import { defaultParams } from '../../default-parameters';
import { dateParameter } from '../../utils';
import { CanUseQueryParameter } from './can-query-parameter.mixin';

type F = Pick<AccountSheetParams, 'minServiceDate' | 'maxServiceDate'>;

export const ServiceDateFilterConfig = (
  translate: TranslateService,
  queryParameter: QueryParameterService<F>,
) =>
  new DateFilterMenuConfig({
    resetLabel: translate.instant('views.accountSheets.reset'),
    submitLabel: translate.instant('views.accountSheets.submit'),
    range: true,
    maxGranularity: DatePickerGranularity.Day,
    onReset: () => {
      queryParameter.setParams({
        minServiceDate: defaultParams.minServiceDate,
        maxServiceDate: defaultParams.maxServiceDate,
      });
    },
  });

export class ServiceDateFilter extends CanUseQueryParameter<F> {
  get serviceDate() {
    const minServiceDate = dateParameter(
      this.queryParameter.getParam('minServiceDate'),
      defaultParams.minServiceDate,
    );
    const maxServiceDate = dateParameter(
      this.queryParameter.getParam('maxServiceDate'),
      defaultParams.maxServiceDate,
    );

    return [minServiceDate, maxServiceDate];
  }

  updateServiceDate(value: Date | [Date, Date]) {
    if (value === null || value === undefined) {
      this.queryParameter.setParams({
        minServiceDate: defaultParams.minServiceDate,
        maxServiceDate: defaultParams.maxServiceDate,
      });
      return;
    }

    if (value instanceof Date && isValid(value)) {
      this.queryParameter.setParams({
        minServiceDate: formatISO(value, { representation: 'date' }) as any,
        maxServiceDate: undefined,
      });
    }

    if (value instanceof Date && !isValid(value)) {
      this.queryParameter.setParams({
        minServiceDate: undefined,
        maxServiceDate: undefined,
      });
    }

    if (Array.isArray(value) && value.length >= 2) {
      this.queryParameter.setParams({
        minServiceDate: isValid(value[0])
          ? (formatISO(value[0], { representation: 'date' }) as any)
          : undefined,
        maxServiceDate: isValid(value[1])
          ? (formatISO(value[1], { representation: 'date' }) as any)
          : undefined,
      });
    }
  }
}
