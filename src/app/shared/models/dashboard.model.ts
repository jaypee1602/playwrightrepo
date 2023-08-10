export interface DashboardSidebar {
  myTasksWidget: DashboardSidebarWidgetInfo;
}

export interface DashboardSidebarWidgetInfo {
  countedInformationUnits: SidebarCountedInformationUnits;
  unpaidAmountsByBookingAccountType: SidebarUnpaidAmountsByBookingAccountType;
  bankAccountsBalanceSum: number;
}

export interface SidebarCountedInformationUnits {
  preAscertainedCount: number;
  ascertainedCount: number;
  toBeApprovedCount: number;
  approvedCount: number;
  paidCount: number;
}

export interface SidebarUnpaidAmountsByBookingAccountType {
  creditorsTotalAmount: number;
  creditorsOverdueAmount: number;
  debtorsTotalAmount: number;
  debtorsOverdueAmount: number;
}
