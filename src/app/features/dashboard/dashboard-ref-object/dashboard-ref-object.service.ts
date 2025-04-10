import { Injectable } from '@angular/core';
import { State } from '@app/shared/models';
import { getMyUserSettings } from '@app/store/my-user';
import { Store } from '@ngrx/store';
import {
  BehaviorSubject,
  combineLatest,
  filter,
  firstValueFrom,
  lastValueFrom,
  map,
  Observable,
  of,
  share,
  shareReplay,
} from 'rxjs';
import { DashboardWidgetType, GetWidgetsResponse, WidgetDescriptor } from './dashboard-ref-object.interface';
import * as MyUserActions from '@app/store/my-user/my-user.actions';
import { UsersApiService } from '@app/shared/services/api';

@Injectable({
  providedIn: 'root',
})
export class DashboardRefObjectService {
  removedWidgets$ = new BehaviorSubject<string[]>([]);
  addedWidgets$ = new BehaviorSubject<string[]>([]);

  constructor(private userService: UsersApiService) {}

  private getUserWidgets(): Observable<GetWidgetsResponse> {
    return this.userService.getAllUserSettings().pipe(
      filter((userSettings) => !!userSettings),
      map((userSettings) => {
        // Map the user widgets to the widget descriptor because the store using another type
        const userWidgets: WidgetDescriptor[] = (userSettings.widgets ?? []).map((w) => ({
          type: w.type as DashboardWidgetType,
          width: w.width ?? 1,
          editable: true,
          orderIndex: w.orderIndex,
        }));

        return {
          widgets: userWidgets,
          loading: false,
          hasError: false,
        };
      }),
    );
  }

  widgets$: Observable<GetWidgetsResponse> = combineLatest([
    this.getUserWidgets(),
    this.addedWidgets$,
    this.removedWidgets$,
  ]).pipe(
    map(([userWidgets, added, removed]) => {
      console.log('NOW');

      if (userWidgets.hasError || userWidgets.loading) {
        return userWidgets;
      }

      if (userWidgets.widgets.length === 0) {
        userWidgets.widgets = [
          {
            type: DashboardWidgetType.PROFIT,
            orderIndex: 0,
            width: 1,
            editable: false,
          },
          {
            type: DashboardWidgetType.SALES_VOLUME,
            orderIndex: 1,
            width: 1,
            editable: false,
          },
          {
            type: DashboardWidgetType.COSTS,
            orderIndex: 2,
            width: 1,
            editable: false,
          },
          {
            type: DashboardWidgetType.CREDITORS,
            orderIndex: 3,
            width: 1,
            editable: false,
          },
          {
            type: DashboardWidgetType.DEBTORS,
            orderIndex: 4,
            width: 1,
            editable: false,
          },
          {
            type: DashboardWidgetType.BANK_ACCOUNTS_OVERVIEW,
            orderIndex: 5,
            width: 1,
            editable: false,
          },
          {
            type: DashboardWidgetType.WHAT_HAVE_I_EARNED,
            orderIndex: 6,
            width: 1,
            editable: false,
          },
          {
            type: DashboardWidgetType.FINANCIAL_ASSETS,
            orderIndex: 7,
            width: 1,
            editable: false,
          },
          {
            type: DashboardWidgetType.ASSETS,
            orderIndex: 8,
            width: 1,
            editable: false,
          },
        ];
      }

      const addedWidgets = added.map((type, index) => ({
        type: type as DashboardWidgetType,
        orderIndex: 0,
        width: 1,
        editable: true,
      }));

      const withAddedWidgets = [...userWidgets.widgets, ...addedWidgets];

      let filteredWidgets = withAddedWidgets.filter(({ type }) => !removed.includes(type));

      filteredWidgets = filteredWidgets.map((widget, index) => ({
        ...widget,
        orderIndex: index,
      }));

      return {
        loading: false,
        hasError: false,
        widgets: filteredWidgets,
      };
    }),
    shareReplay(1),
  );

  async saveWidgets(widgets: WidgetDescriptor[]) {
    const userSettings = await lastValueFrom(this.userService.getAllUserSettings());

    userSettings.widgets = widgets;

    await lastValueFrom(this.userService.setAllUserSettings(userSettings));
  }

  removeWidget(type: string): void {
    this.removedWidgets$.next([...this.removedWidgets$.value, type]);
  }

  addWidget(types: string[]): void {
    this.addedWidgets$.next([...this.addedWidgets$.value, ...types]);
  }
}
