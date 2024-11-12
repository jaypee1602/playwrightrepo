import { gql } from 'apollo-angular';

export const WEALT_WIDGETS_QUERY = gql`
  query wealthWidgets {
    wealthWidgets {
      unit {
        id
        name
        type
      }
      financialAssetMarketValue
      bankAccountValue
      loanValue
    }
  }
`;

export const WEALTH_WIDGET_ORDER_MUTATION = gql`
  mutation wealthWidgetOrder($widgetOrder: [ID!]) {
    wealthWidgetOrder(unitOrder: $widgetOrder)
  }
`;
