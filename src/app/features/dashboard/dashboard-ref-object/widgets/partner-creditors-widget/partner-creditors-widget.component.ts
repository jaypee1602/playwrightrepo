import { Injector } from '@angular/core';
import { gql, TypedDocumentNode } from 'apollo-angular';
import { ListWidgetComponent, WidgetDataListItem, WidgetListData, WidgetListOptions } from '../../common/list-widget/list-widget.component';
import { GET_DATA, META, QUERY, RESOLVE_DATA, RESOLVE_OPTIONS, UNIT_ID } from '../../common/tokens';
import { GetWidgetDataResult, GetWidgetDataVariables, WidgetMeta } from '../../common/interface';

type PartnerCreditorsWidgeOptions = { [key: string]: any };
type PartnerCreditorsWidgeResult = { [key: string]: any };

const query: TypedDocumentNode<PartnerCreditorsWidgeResult, PartnerCreditorsWidgeOptions> = gql`
    query unitWidgets($unitId: ID!, $orderBy: PageOrder!, $limit: Int!) {
        unitWidgets(unitId: $unitId) {
            unitId
            creditors(input: { limit: $limit, orderBy: $orderBy }) {
                total
                breakdown {
                    partner
                    total
                }
            }
        }
    }
`;

const resolveOptions = (options: WidgetListOptions): GetWidgetDataVariables => {
    return options;
}

const resolveData = (data: GetWidgetDataResult): WidgetListData => {
    const creditors = data.unitWidgets.creditors;

    const total = creditors.total;
    const items: WidgetDataListItem[] = creditors.breakdown.map(item => {
        return {
            name: item.partner,
            value: item.total,
        };
    });

    return {
        total,
        items,
    }
};

export class PartnerCreditorsWidgetFactory {

    meta(): WidgetMeta {
        return {
            title: "views.dashBoard.creditors",
            subtitle: "views.infoUnitGrid.partner",
            total: "views.dashBoard.inTotal",
            description: "labels.amount",
            canOrder: true,
        }
    }

    create(): new () => ListWidgetComponent {
        return ListWidgetComponent;
    }

    injector(parent: Injector, unitId: number) {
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