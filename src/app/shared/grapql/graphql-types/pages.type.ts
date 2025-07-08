import { PageInfo } from './general.type.type';

/**
 * @deprecated The method should not be used
 */
export interface Paged<T> {
  edges: Edge<T>[];
  pageInfo: PageInfo;
}

/**
 * @deprecated The method should not be used
 */
export interface Edge<T> {
  cursor: string;
  node: T;
}
