export interface AmountChartData {
  refObjectId: number;
  totalAmount: number;
  growthRate: number;
  yearRatePeriod: {
    months: number[];
    amounts: number[];
  };
}
