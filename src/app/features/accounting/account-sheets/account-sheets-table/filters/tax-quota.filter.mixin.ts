import { NumberFilterMenuConfig } from '@teal-ui';
import { CanUseQueryParameter } from './can-query-parameter.mixin';
import { TranslateService } from '@ngx-translate/core';
import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { AccountSheetParams } from '../../account-sheets.interface';
import { defaultParams } from '../../default-parameters';

export const TaxQuotaFilterConfig = (
    translate: TranslateService,
    queryParameter: QueryParameterService<AccountSheetParams>,
) => new NumberFilterMenuConfig({
    reset: translate.instant('views.accountSheets.reset'),
    placeholder: translate.instant('views.accountSheets.taxQuota.taxQuota'),
    minPlaceholder: translate.instant('views.accountSheets.taxQuota.min'),
    maxPlaceholder: translate.instant('views.accountSheets.taxQuota.max'),
    unit: "€",
    onReset: () => {
        queryParameter.setParams({
            minTaxQuota: defaultParams.minTaxQuota,
            maxTaxQuota: defaultParams.maxTaxQuota,
        })
    }
});

export class TaxQuotaFilter<T> extends CanUseQueryParameter<T> {

    get taxQuota() {
        return [
            this.queryParameter.getParam("minTaxQuota"),
            this.queryParameter.getParam("maxTaxQuota"),
        ]
    }

    updateTaxQuota(value: number[]) {
        if (value.length === 2) {
            this.queryParameter.setParams({
                minTaxQuota: value[0],
                maxTaxQuota: value[1],
            });
        }

        if (value.length === 1) {
            this.queryParameter.setParam("maxTaxQuota", value[0]);
        }

        if (value.length === 0) {
            this.queryParameter.setParam("minTaxQuota", undefined);
            this.queryParameter.setParam("maxTaxQuota", undefined);
        }
    }

}


