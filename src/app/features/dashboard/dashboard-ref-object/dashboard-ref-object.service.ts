import { Injectable } from '@angular/core';
import { State } from '@app/shared/models';
import { getMyUserSettings } from '@app/store/my-user';
import { Store } from '@ngrx/store';
import { BehaviorSubject, combineLatest, filter, map, Observable } from 'rxjs';
import { DashboardWidgetType, GetWidgetsResponse, WidgetDescriptor } from './dashboard-ref-object.interface';

@Injectable({
    providedIn: 'root'
})
export class DashboardRefObjectService {

    removedWidgets$ = new BehaviorSubject<string[]>([]);
    addedWidgets$ = new BehaviorSubject<string[]>([]);

    constructor(
        private store: Store<State>
    ) { }

    /**
     * Get the widgets for the dashboard
     * The balance widget is always the first widget
     */
    private getWidgets(): Observable<GetWidgetsResponse> {
        const alwaysWidgets: WidgetDescriptor[] = [
            {
                type: DashboardWidgetType.PROFIT,
                orderIndex: -3,
                editable: false
            }, {
                type: DashboardWidgetType.SALES_VOLUME,
                orderIndex: -2,
                editable: false
            }, {
                type: DashboardWidgetType.COSTS,
                orderIndex: -1,
                editable: false
            }
        ];

        return this.store
            .select(getMyUserSettings)
            .pipe(
                filter((userSettings) => !!userSettings),
                map((userSettings) => {

                    // Map the user widgets to the widget descriptor because the store using another type
                    const userWidgets: WidgetDescriptor[] = (userSettings.widgets ?? []).map(w => ({
                        ...w,
                        type: w.type as DashboardWidgetType,
                        editable: true
                    }));

                    return {
                        hasError: false,
                        loading: false,
                        widgets: [
                            ...alwaysWidgets,
                            ...userWidgets,
                        ]
                    }
                }),
            );

    }

    widgets$: Observable<GetWidgetsResponse> = combineLatest([
        this.getWidgets(),
        this.addedWidgets$,
        this.removedWidgets$,
    ]).pipe(
        map(([widgets, added, removed]) => {

            if (widgets.hasError || widgets.loading) {
                return widgets;
            }

            const filteredWidgets = widgets.widgets.filter(({ type }) => !removed.includes(type));

            const addedWidgets = added.map(type => ({
                type: type as DashboardWidgetType,
                orderIndex: 0,
                editable: true
            }));

            const newWidgets = [
                ...filteredWidgets,
                ...addedWidgets
            ];

            return {
                ...widgets,
                widgets: newWidgets
            }


        })
    );

    // addableWidgets$: Observable<DashboardWidgetType[]> = this.widgets$.pipe(
    //     map(({ widgets }) => {
            
    //     }
    //     )
    // );

    removeWidget(type: string): void {
        this.removedWidgets$.next([...this.removedWidgets$.value, type]);
    }

    addWidget(types: string[]): void {
        this.addedWidgets$.next([...this.addedWidgets$.value, ...types]);
    }

}