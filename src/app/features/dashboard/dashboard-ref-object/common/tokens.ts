/* eslint-disable @typescript-eslint/no-explicit-any */

import { InjectionToken } from '@angular/core';
import { TypedDocumentNode } from 'apollo-angular';
import { WidgetDataResolver, WidgetMeta, WidgetOptionsResolver, WidgetDataFetcher } from './interface';

export const META = new InjectionToken<WidgetMeta>('META');
export const UNIT_ID = new InjectionToken<number>('UNIT_ID');
export const QUERY = new InjectionToken<TypedDocumentNode<any, any>>('QUERY');
export const RESOLVE_OPTIONS = new InjectionToken<WidgetOptionsResolver<any>>('RESOLVE_OPTIONS');
export const RESOLVE_DATA = new InjectionToken<WidgetDataResolver<any>>('RESOLVE_DATA');
export const GET_DATA = new InjectionToken<WidgetDataFetcher<any, any>>('GET_DATA');

/* eslint-enable @typescript-eslint/no-explicit-any */
