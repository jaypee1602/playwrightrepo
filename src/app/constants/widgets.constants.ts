// This names also used like image scr path for widgets previews
export enum WidgetNameOld {
  taskManager = 'taskManager',
  organigram = 'organigram',
  paymentAccountsSum = 'paymentAccountsSum',
  creditorsWidget = 'creditorsWidget',
  debtorsWidget = 'debtorsWidget',
  openPositions = 'openPositions',
  guv = 'guv',
  transactionsWidget = 'transactionsWidget',
  bankBalance = 'bankBalance',
}
export enum WidgetName {
  creditorsWidget = 'creditorsWidget',
  debtorsWidget = 'debtorsWidget',
  bankAccountsOverview = 'bankAccountsOverview',
  whatHaveIEarned = 'whatHaveIEarned',
  assets = 'assets',
  premilitaryVatReturn = 'premilitaryVatReturn',
  vendors = 'vendors',
  customers = 'customers',
}

export const WIDGETS_LIST = [
  { width: 1, type: WidgetName.creditorsWidget },
  { width: 1, type: WidgetName.debtorsWidget },
  { width: 1, type: WidgetName.bankAccountsOverview },
  { width: 1, type: WidgetName.whatHaveIEarned },
  { width: 1, type: WidgetName.assets },
  // { width: 1, type: WidgetName.premilitaryVatReturn },
  // { width: 1, type: WidgetName.vendors },
  // { width: 1, type: WidgetName.customers },
];

export const WIDGETS_LIST_OLD = [
  { width: 1, type: WidgetNameOld.creditorsWidget },
  { width: 1, type: WidgetNameOld.debtorsWidget },
  { width: 1, type: WidgetNameOld.bankBalance },
  { width: 1, type: WidgetNameOld.taskManager },
  { width: 1, type: WidgetNameOld.organigram },
  { width: 1, type: WidgetNameOld.paymentAccountsSum },
  { width: 1, type: WidgetNameOld.openPositions },
  { width: 1, type: WidgetNameOld.guv },
];
