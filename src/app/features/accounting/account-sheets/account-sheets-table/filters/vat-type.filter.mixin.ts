import { NumberFilterMenuConfig } from '@teal-ui';
import { CanUseQueryParameter } from './can-query-parameter.mixin';
import { TranslateService } from '@ngx-translate/core';
import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { AccountSheetParams } from '../../account-sheets.interface';

export const VatTypeFilterConfig = (
    translate: TranslateService,
    queryParameter: QueryParameterService<AccountSheetParams>,
) => new NumberFilterMenuConfig({
    reset: translate.instant('views.accountSheets.reset'),
    placeholder: translate.instant('views.accountSheets.vatType.vatType'),
    minPlaceholder: translate.instant('views.accountSheets.vatType.min'),
    maxPlaceholder: translate.instant('views.accountSheets.vatType.max'),
    unit: "%",
    onReset: () => {
        console.log('reset');
    }
});

export class VatTypeFilter<T> extends CanUseQueryParameter<T> {

    get vatType() {
        return [
            this.queryParameter.getParam("minVatType"),
            this.queryParameter.getParam("maxVatType"),
        ]
    }

    updateVatType(value: number[]) {
        if (value.length === 2) {
            this.queryParameter.setParams({
                minVatType: value[0],
                maxVatType: value[1],
            });
        }

        if (value.length === 1) {
            this.queryParameter.setParam("maxVatType", value[0]);
        }

        if (value.length === 0) {
            this.queryParameter.setParam("minVatType", undefined);
            this.queryParameter.setParam("maxVatType", undefined);
        }
    }

}


