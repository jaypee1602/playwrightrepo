import { Injector } from '@angular/core';
import { gql, TypedDocumentNode } from 'apollo-angular';
import {
  BoxesWidgetComponent,
  WidgetBoxesData,
  WidgetBoxesOptions,
  WidgetDataBoxesItem,
} from '../../common/boxes-widget/boxes-widget.component';
import { GetWidgetDataVariables, WidgetMeta } from '../../common/interface';
import { GET_DATA, META, QUERY, RESOLVE_DATA, RESOLVE_OPTIONS, UNIT_ID } from '../../common/tokens';
import { BankAccountsOverviewWidgetData } from './bank-accounts-overview-widget.interface';

interface BankAccountsOverviewWidgeOptions {
  unitId: number;
}

interface BankAccountsOverviewWidgeResult {
  unitWidgets: {
    unitId: number;
    bankAccounts: BankAccountsOverviewWidgetData;
  };
}

const query: TypedDocumentNode<BankAccountsOverviewWidgeResult, BankAccountsOverviewWidgeOptions> = gql`
  query unitWidgets($unitId: ID!) {
    unitWidgets(unitId: $unitId) {
      unitId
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
};

const resolveData = (data: BankAccountsOverviewWidgeResult): WidgetBoxesData => {
  const { bankAccounts, total }: BankAccountsOverviewWidgetData = data.unitWidgets.bankAccounts;

  const items: WidgetDataBoxesItem[] = bankAccounts.map((item) => {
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
  };
};

export class BankAccountsOverviewWidgetFactory {
  meta(): WidgetMeta {
    return {
      title: 'views.dashBoard.bankAccountSummary',
      total: 'views.dashBoard.balance',
      additional: 'views.dashBoard.updated',
    };
  }

  create(): new () => BoxesWidgetComponent {
    return BoxesWidgetComponent;
  }

  injector(parent: Injector, unitId: number) {
    return Injector.create({
      providers: [
        { provide: META, useValue: this.meta() },
        { provide: UNIT_ID, useValue: unitId },
        { provide: QUERY, useValue: query },
        { provide: RESOLVE_OPTIONS, useValue: resolveOptions },
        { provide: RESOLVE_DATA, useValue: resolveData },
        // this is required to get the data from the service until the costs, profit, sales-volume api is ready
        { provide: GET_DATA, useValue: null },
      ],
      parent,
    });
  }
}
