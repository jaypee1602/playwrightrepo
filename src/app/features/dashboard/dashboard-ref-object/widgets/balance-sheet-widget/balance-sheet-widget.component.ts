import { inject, Injector } from '@angular/core';
import { gql, TypedDocumentNode } from 'apollo-angular';
import { GetWidgetDataResult, GetWidgetDataVariables, WidgetMeta } from '../../common/interface';
import { ListWidgetComponent, WidgetDataListItem, WidgetListData, WidgetListOptions } from '../../common/list-widget/list-widget.component';
import { GET_DATA, META, QUERY, RESOLVE_DATA, RESOLVE_OPTIONS, UNIT_ID } from '../../common/tokens';
import { BalanceSheetWidgetData } from './balance-sheet-widget.interface';
import { UtilsService } from '@app/shared/services/local';
import { TranslateService } from '@ngx-translate/core';
import { DateTime } from 'luxon';

type BalanceSheetWidgeOptions = { [key: string]: any };
type BalanceSheetWidgeResult = { [key: string]: any };

const query: TypedDocumentNode<BalanceSheetWidgeResult, BalanceSheetWidgeOptions> = gql`
    query unitWidgets($unitId: ID!) {
        unitWidgets(unitId: $unitId) {
            unitId
            balanceSheet {
                netWorth
                fixedAssets
                receivables
                cashAndBankBalance
                longTermLiabilities
                shortTermLiabilities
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

    const balancesheetSheet: BalanceSheetWidgetData = data.unitWidgets.balanceSheet;

    const total = balancesheetSheet.netWorth;
    const items: WidgetDataListItem[] = [
        {
            name: "views.dashBoard.structureWidget.LONG_TERM_INVESTMENTS",
            value: balancesheetSheet.longTermLiabilities,
        },
        {
            name: "views.dashBoard.structureWidget.CURRENT_RECEIVABLES",
            value: balancesheetSheet.receivables
        },
        {
            name: "views.dashBoard.structureWidget.BANK_BALANCE_AND_CASH",
            value: balancesheetSheet.cashAndBankBalance
        },
        {
            name: "views.dashBoard.structureWidget.LONG_TERM_DEBT",
            value: balancesheetSheet.longTermLiabilities
        },
        {
            name: "views.dashBoard.structureWidget.SHORT_TERM_DEBT",
            value: balancesheetSheet.shortTermLiabilities
        }
    ];

    return {
        items,
        total,
    }
};

export class BalanceSheetWidgetFactory {

    meta(): WidgetMeta {
        return {
            title: "views.dashBoard.balanceSheet",
            total: "views.dashBoard.ownAssets",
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