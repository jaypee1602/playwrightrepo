export enum ViewModes {
  exported = 'exported',
  available = 'available',
  containers = 'containers',
}

export interface ExportReport {
  [ViewModes.exported]: number;
  [ViewModes.available]: number;
  [ViewModes.containers]: number;
  yearMonth: string;
}
