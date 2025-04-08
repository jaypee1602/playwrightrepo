import { inject, Injector } from '@angular/core';
import { gql, TypedDocumentNode } from 'apollo-angular';
import { GetWidgetDataResult, GetWidgetDataVariables, WidgetMeta } from '../../common/interface';
import { ListWidgetComponent, WidgetDataListItem, WidgetListData, WidgetListOptions } from '../../common/list-widget/list-widget.component';
import { GET_DATA, META, QUERY, RESOLVE_DATA, RESOLVE_OPTIONS, UNIT_ID } from '../../common/tokens';

import { UtilsService } from '@app/shared/services/local';
import { TranslateService } from '@ngx-translate/core';
import { DateTime } from 'luxon';
import { OperatingResultWidgetData } from './operating-result-widget.interface';

type OperatingResultWidgeOptions = { [key: string]: any };
type OperatingResultWidgeResult = { [key: string]: any };

const query: TypedDocumentNode<OperatingResultWidgeResult, OperatingResultWidgeOptions> = gql`
    query unitWidgets($unitId: ID!) {
        unitWidgets(unitId: $unitId) {
            unitId
            operatingResult {
                entries {
                    key
                    name
                    order
                    value
                }
            }
        }
    }
`;

const resolveOptions = (options: WidgetListOptions): GetWidgetDataVariables => {
    return {
        unitId: options.unitId,
    };
}

const resolveData = (data: GetWidgetDataResult): WidgetListData => {

    const entries: OperatingResultWidgetData = data.unitWidgets.operatingResult.entries;

    const totalKeys = ["ENTERPRISE_RESULT", "IMMO_RESULT", "RESULT"];

    const total = entries.find((entry) => totalKeys.includes(entry.key))?.value || 0;

    const items: WidgetDataListItem[] = entries.filter((entry) => !totalKeys.includes(entry.key)).slice(0, 6).map((entry) => {
        return {
            name: `views.dashBoard.widgets.whatHaveIEarned.${entry.key}`,
            value: entry.value
        }
    });

    return {
        items,
        total,
    }
};

export class OperatingResultWidgetFactory {

    meta(): WidgetMeta {
        return {
            title: "views.dashBoard.widgets.whatHaveIEarned.title",
            total: "views.dashBoard.widgets.whatHaveIEarned.total",
            timeRange: {
                start: DateTime.local().startOf('year').toJSDate(),
            }
        }
    }

    create(): new () => ListWidgetComponent {
        return ListWidgetComponent;
    }

    injector(parent: Injector, unitId: number) {

        const utilsService = parent.get(UtilsService);
        const translateService = parent.get(TranslateService);

        return Injector.create(
            {
                providers: [
                    { provide: META, useValue: this.meta() },
                    { provide: UNIT_ID, useValue: unitId },
                    { provide: QUERY, useValue: query },
                    { provide: RESOLVE_OPTIONS, useValue: resolveOptions },
                    { provide: RESOLVE_DATA, useValue: resolveData },
                    // this is required to get the data from the service until the costs, profit, sales-volume api is ready
                    { provide: GET_DATA, useValue: null },
                ],
                parent
            }
        );
    }

}