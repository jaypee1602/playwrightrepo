import { ListItemProps } from './list.variance';

export interface ListItem {
  /**
   * The unique key of the list item.
   */
  key: string | number;

  /**
   * The label of the list item.
   */
  description?: string;

  /**
   * The value of the list item.
   */
  label: string;

  /**
   * The icon of the list item.
   */
  icon?: string;

  /**
   * The loading state of the item.
   */
  loading?: boolean;

  /**
   * The loading state of the item.
   */
  progress?: number | null;

  /**
   * Whether the item has failed.
   */
  failed?: boolean;

  /**
   * The readonly state of the item.
   */
  readonly?: boolean;

  /**
   * The disabled state of the item.
   */
  disabled?: boolean;

  /**
   * Whether the list item can deleted.
   */
  canDelete?: boolean;

  /**
   *
   */
  color?: ListItemProps['color'];
}

export type ListItems = ListItem[];
