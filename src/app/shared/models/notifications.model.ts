export interface Task {
  title: string; // used as unique value
  text: string;
  url?: string;
  action?: () => void;
}
