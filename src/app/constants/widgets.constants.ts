// This names also used like image scr path for widgets previews
export enum WIDGET_NAME {
  taskManager = 'taskManager',
  organigram = 'organigram',
  overviewChart = 'overviewChart',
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
  { width: 1, type: WIDGET_NAME.taskManager },
  { width: 1, type: WIDGET_NAME.organigram },
  { width: 2, type: WIDGET_NAME.overviewChart },
  { width: 1, type: WIDGET_NAME.paymentAccountsSum },
  { width: 1, type: WIDGET_NAME.creditorsWidget },
  { width: 1, type: WIDGET_NAME.debtorsWidget },
  { width: 1, type: WIDGET_NAME.openPositions },
  { width: 1, type: WIDGET_NAME.guv },
  { width: 1, type: WIDGET_NAME.transactionsWidget },
  { width: 1, type: WIDGET_NAME.liquidity },
];
