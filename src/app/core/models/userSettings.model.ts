export interface WidgetSettings {
  orderIndex?: number;
  type?: string;
  width?: number;
}

export interface UserSettings {
  userId?: number;
  widgets: WidgetSettings[];
}
