export interface Task {
  title: string; // used as unique value
  id?: number; // only title isn't enought for unique value
  text: string;
  url?: string;
  iconName?: string;
  warning?: boolean;
  action?: () => void;
}

export interface DoNotification {
  header: string;
  message: string;
  type: DoNotificationTypes;
  duration?: number;
  showButton?: boolean;
  buttonLabel?: string;
  // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
  buttonClick?: Function;
}

export enum DoNotificationTypes {
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
  INFO = 'INFO',
  WARNING = 'WARNING',
}
