// This names also used like image scr path for widgets previews
export enum WidgetName {
  taskManager = 'taskManager',
  organigram = 'organigram',
  paymentAccountsSum = 'paymentAccountsSum',
  creditorsWidget = 'creditorsWidget',
  debtorsWidget = 'debtorsWidget',
  openPositions = 'openPositions',
  guv = 'guv',
  transactionsWidget = 'transactionsWidget',
  liquidity = 'liquidity',
  bankBalance = 'bankBalance',
}

export const WIDGETS_LIST = [
  { width: 1, type: WidgetName.taskManager },
  { width: 1, type: WidgetName.organigram },
  { width: 1, type: WidgetName.paymentAccountsSum },
  { width: 1, type: WidgetName.creditorsWidget },
  { width: 1, type: WidgetName.debtorsWidget },
  { width: 1, type: WidgetName.openPositions },
  { width: 1, type: WidgetName.guv },
  { width: 1, type: WidgetName.transactionsWidget },
  { width: 1, type: WidgetName.liquidity },
];
