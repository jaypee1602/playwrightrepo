import { NumberFilterMenuConfig } from '@teal-ui';
import { CanUseQueryParameter } from './can-query-parameter.mixin';
import { TranslateService } from '@ngx-translate/core';
import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { AccountSheetParams } from '../../account-sheets.interface';
import { defaultParams } from '../../default-parameters';

export const AmountFilterConfig = (
    translate: TranslateService,
    queryParameter: QueryParameterService<AccountSheetParams>,
) => new NumberFilterMenuConfig({
    reset: translate.instant('views.accountSheets.reset'),
    placeholder: translate.instant('views.accountSheets.amount.amount'),
    minPlaceholder: translate.instant('views.accountSheets.amount.min'),
    maxPlaceholder: translate.instant('views.accountSheets.amount.max'),
    unit: "€",
    onReset: () => {
        queryParameter.setParams({
            minAmount: defaultParams.minAmount,
            maxAmount: defaultParams.maxAmount,
        })
    }
});

export class AmountFilter<T> extends CanUseQueryParameter<T> {

    get amount() {
        return [
            this.queryParameter.getParam("minAmount"),
            this.queryParameter.getParam("maxAmount"),
        ]
    }

    updateAmount(value: number[]) {
        if (value.length === 2) {
            this.queryParameter.setParams({
                minAmount: value[0],
                maxAmount: value[1],
            });
        }

        if (value.length === 1) {
            this.queryParameter.setParam("maxAmount", value[0]);
        }

        if (value.length === 0) {
            this.queryParameter.setParam("minAmount", undefined);
            this.queryParameter.setParam("maxAmount", undefined);
        }
    }

}


