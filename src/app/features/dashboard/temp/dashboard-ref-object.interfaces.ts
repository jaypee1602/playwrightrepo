/* eslint-disable @typescript-eslint/no-empty-object-type */

import { GraphQLFormattedError } from 'graphql';
import { Observable } from 'rxjs';

type WidgetData = object;
type GetDataOptions = object;

export interface DashboardWidgetError {
  hasError: true;
  loading: false;
  errors?: Error | readonly GraphQLFormattedError[];
}

export interface DashboardWidgetLoading {
  loading: true;
  hasError?: false;
}

export interface DashboardWidgetLoaded {
  loading?: false;
  hasError?: false;
}

export type GetDataResponse<T> = (T & DashboardWidgetLoaded) | DashboardWidgetLoading | DashboardWidgetError;
export interface DashboardWidgetService<T extends WidgetData, O extends GetDataOptions = {}> {
  getData: (unitID: number, options?: O) => Observable<GetDataResponse<T>>;
}

export interface GenericUnitWealthWidgetsResponse<K extends string, T> {
  unitWidgets: {
    unitID: number;
  } & Record<K, T>;
}
