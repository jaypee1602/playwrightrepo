import { Injector } from '@angular/core';
import { gql, TypedDocumentNode } from 'apollo-angular';
import { GetWidgetDataResult, GetWidgetDataVariables, WidgetMeta } from '../../common/interface';
import { BoxesWidgetComponent, WidgetBoxesData, WidgetBoxesOptions } from '../../common/boxes-widget/boxes-widget.component';
import { GET_DATA, META, QUERY, RESOLVE_DATA, RESOLVE_OPTIONS, UNIT_ID } from '../../common/tokens';
import { BankAccountsOverviewWidgetData } from './bank-accounts-overview-widget.interface';
import { WidgetDataBoxesItem } from '../../common/boxes-widget/boxes-widget.component';

type BankAccountsOverviewWidgeOptions = { [key: string]: any };
type BankAccountsOverviewWidgeResult = { [key: string]: any };

const query: TypedDocumentNode<BankAccountsOverviewWidgeResult, BankAccountsOverviewWidgeOptions> = gql`
    query unitWidgets($unitId: ID!) {
        unitWidgets(unitId: $unitId) {
            unitId,
            bankAccounts {
                total
                bankAccounts {
                    name
                    aliasName
                    currency
                    balance
                    updatedAt
                }
            }
        }
    }
`;

const resolveOptions = (options: WidgetBoxesOptions): GetWidgetDataVariables => {
    return options;
}

const resolveData = (data: GetWidgetDataResult): WidgetBoxesData => {
    const { bankAccounts, total }: BankAccountsOverviewWidgetData = data.unitWidgets.bankAccounts;

    const items: WidgetDataBoxesItem[] = bankAccounts.map(item => {
        return {
            name: item.aliasName ?? item.name,
            value: item.balance,
            additional: item.updatedAt,
            currency: item.currency,
        };
    });

    return {
        total,
        items,
    }
};

export class BankAccountsOverviewWidgetFactory {

    meta(): WidgetMeta {
        return {
            title: "views.dashBoard.bankAccountSummary",
            total: "views.dashBoard.balance",
            additional: "views.dashBoard.updated",
        }
    }

    create(): new () => BoxesWidgetComponent {
        return BoxesWidgetComponent;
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