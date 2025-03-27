import { Injector } from '@angular/core';
import { gql, TypedDocumentNode } from 'apollo-angular';
import { GetWidgetDataResult, GetWidgetDataVariables, WidgetMeta } from '../../common/interface';
import { ListWidgetComponent, WidgetDataListItem, WidgetListData, WidgetListOptions } from '../../common/list-widget/list-widget.component';
import { GET_DATA, META, QUERY, RESOLVE_DATA, RESOLVE_OPTIONS, UNIT_ID } from '../../common/tokens';

type FinancialAssetsWidgeOptions = { [key: string]: any };
type FinancialAssetsWidgeResult = { [key: string]: any };

const query: TypedDocumentNode<FinancialAssetsWidgeResult, FinancialAssetsWidgeOptions> = gql`
    query unitWidgets($unitId: ID!) {
        unitWidgets(unitId: $unitId) {
            unitId
            financialAssets {
                total
                acquisitionPrice
                costs
                priceGain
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

    const financialAssets = data.unitWidgets.financialAssets;

    const total = financialAssets.total;
    const items: WidgetDataListItem[] = [
        {
            name: "financialAssets.purchasePrice",
            value: financialAssets.acquisitionPrice
        },
        {
            name: "financialAssets.cost",
            value: financialAssets.costs
        },
        {
            name: "financialAssets.increaseInValue",
            value: financialAssets.priceGain
        }
    ];

    return {
        total,
        items,
    }
};

export class FinancialAssetsWidgetFactory {

    meta(unitId: number): WidgetMeta {
        return {
            title: "financialAssets.financialAssetsName",
            total: "financialAssets.totalMarketValue",
            limit: 3,
            readMore: {
                title: "views.dashBoard.widgets.financialAssets.moreInformation",
                link: `/dashboard/${unitId}/financial-assets`
            }
        }
    }

    create(): new () => ListWidgetComponent {
        return ListWidgetComponent;
    }

    injector(parent: Injector, unitId: number) {
        return Injector.create(
            {
                providers: [
                    { provide: META, useValue: this.meta(unitId) },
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