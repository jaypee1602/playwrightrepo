export interface Task {
  title: string; // used as unique value
  id?: number; // only title isn't enought for unique value
  text: string;
  url?: string;
  action?: () => void;
}
