export enum DashboardWidgetType {
    PROFIT = 'profit',
    SALES_VOLUME = 'salesVolume',
    COSTS = 'costs',
    BANK_ACCOUNTS_OVERVIEW = 'bankAccountsOverview',
    CREDITORS = 'creditorsWidget',
    DEBTORS = 'debtorsWidget',
    FINANCIAL_ASSETS = 'financialAssets',
    ASSETS = 'assets',
    WHAT_HAVE_I_EARNED = 'whatHaveIEarned',
    // BALANCE = 'balance',
    // BALANCE_SHEET = 'balance_sheet',
}

export interface WidgetDescriptor {
    type: DashboardWidgetType;
    width?: number;
    orderIndex?: number;
    editable?: boolean;
}

export interface GetWidgetsResponse {
    loading: boolean;
    hasError: boolean;
    widgets: WidgetDescriptor[];
}