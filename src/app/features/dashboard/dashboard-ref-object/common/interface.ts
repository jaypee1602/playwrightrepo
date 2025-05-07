import { Observable } from 'rxjs';
import { WidgetBoxesData, WidgetBoxesOptions } from './boxes-widget/boxes-widget.component';
import { WidgetLineData, WidgetLineOptions } from './line-widget/line-widget.component';
import { WidgetListData, WidgetListOptions } from './list-widget/list-widget.component';
import { DashboardRefObjectDataService } from '../dashboard-ref-object-data.service';
import { GraphQLFormattedError } from 'graphql';
import { TypedDocumentNode } from 'apollo-angular';

// export abstract class WidgetFactory<
//     Result extends GetWidgetDataResult, // Hängt vom Widget ab
//     Variables extends GetWidgetDataVariables, // Hängt vom Widget ab
//     WidgetData extends { [key: string]: any }, // Hängt vom Widget Typ ab
//     WidgetVariables extends { [key: string]: any }, // Hängt vom Widget Typ ab
//     Widget extends WidgetBase<WidgetData, WidgetVariables>,
// > {
//     // abstract query(): GetWidgetDataQuery<Result, Variables>;

//     // abstract resolveOptions(options: WidgetVariables): Variables; // the widget transforms options from widget type to fetch type
//     // abstract resolveData(data: Result): Observable<WidgetData>;

//     abstract create(): new () => Widget
// }

/*
 WidgetListOptions 
 -> resolveOptions(WidgetListOptions) 
 -> GetWidgetDataVariables 
 -> getData(GetWidgetDataVariables) | resolveData(GetWidgetDataVariables) 
 -> GetWidgetDataResponse<GetWidgetDataResult> 
 -> GetWidgetDataResult 
 -> resolveData(GetWidgetDataResult) 
 -> WidgetListData
*/

export interface DashboardWidgetError {
  hasError: true;
  errors?: readonly GraphQLFormattedError[];
  data: null;
}

export interface DashboardWidgetLoaded<T> {
  hasError: false;
  errors: undefined;
  data: T;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type GetWidgetDataVariables = Record<string, any>;

export interface GetWidgetDataResult {
  unitWidgets: {
    unitId: number;
    [key: string]: string | number | boolean | null | object;
  }[];
}

export type GetWidgetDataQuery<
  Result extends GetWidgetDataResult,
  Variables extends GetWidgetDataVariables,
> = TypedDocumentNode<Result, Variables>;

export type GetWidgetDataResponse<Result extends GetWidgetDataResult = GetWidgetDataResult> =
  | DashboardWidgetLoaded<Result>
  | DashboardWidgetError;

export type WidgetOptionsResolver<T extends WidgetListOptions | WidgetLineOptions | WidgetBoxesOptions> = (
  options: T,
) => GetWidgetDataVariables;

export type WidgetDataResolver<T extends WidgetListData | WidgetLineData | WidgetBoxesData> = (
  data: GetWidgetDataResult,
) => T;

export type WidgetDataFetcher<
  Result extends GetWidgetDataResult = GetWidgetDataResult,
  Variables extends GetWidgetDataVariables = GetWidgetDataVariables,
> = (
  options: Variables,
  dataService: DashboardRefObjectDataService,
) => Observable<GetWidgetDataResponse<Result>>;

export interface WidgetMeta {
  title: string;
  subtitle?: string;
  total?: string | true;
  description?: string;
  canOrder?: boolean;
  difference?: string | true;
  differenceDirection?: 'up' | 'down'; // Describes whether the difference is positively valued if it rises or falls
  additional?: string;
  limit?: number;
  borderColor?: string;
  backgroundColor?: string;
  timeRange?: {
    start: Date;
    end?: Date;
  };
  readMore?: {
    title: string;
    link: string;
  };
  getData?: WidgetDataFetcher<GetWidgetDataResult, GetWidgetDataVariables>;
}
