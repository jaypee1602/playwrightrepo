import { Injector } from '@angular/core';
import { gql, TypedDocumentNode } from 'apollo-angular';
import { map, Observable } from 'rxjs';
import { GetWidgetDataResponse, GetWidgetDataResult, GetWidgetDataVariables, WidgetMeta } from '../../common/interface';
import { LineWidgetComponent, WidgetLineData, WidgetLineOptions } from '../../common/line-widget/line-widget.component';
import { GET_DATA, META, QUERY, RESOLVE_DATA, RESOLVE_OPTIONS, UNIT_ID } from '../../common/tokens';
import { DashboardRefObjectDataService } from '../../dashboard-ref-object-data.service';
import { DateTime } from 'luxon';

type SalesVolumeWidgeOptions = { [key: string]: any };
type SalesVolumeWidgeResult = { [key: string]: any };

const resolveOptions = (options: WidgetLineOptions): GetWidgetDataVariables => {
    return options;
}

const resolveData = (data: GetWidgetDataResult): WidgetLineData => {
    if (!data) {
        return {
            total: 0,
            labels: [],
            data: []
        };
    }

    const firstLabel = data.yearRatePeriod.months[0];
    const year = DateTime.local().startOf('year').toFormat('yyyy');

    return {
        total: data.totalAmount,
        difference: data.growthRate,
        labels: data.yearRatePeriod.months,
        data: data.yearRatePeriod.amounts,
        xAxis: [
            [`months.${firstLabel}`, year],
            "views.dashBoard.today",
        ],
    }
};

export class SalesVolumeWidgetFactory {

    meta(): WidgetMeta {
        return {
            title: "views.dashBoard.salesVolume",
            total: true,
            difference: "views.dashBoard.chartWidget.difference",
            backgroundColor: 'rgba(6, 89, 85, 0.25)',
            borderColor: '#065955',
        }
    }

    create(): new () => LineWidgetComponent {
        return LineWidgetComponent;
    }

    injector(parent: Injector, unitId: number) {
        return Injector.create(
            {
                providers: [
                    { provide: META, useValue: this.meta() },
                    { provide: UNIT_ID, useValue: unitId },
                    { provide: QUERY, useValue: null },
                    { provide: RESOLVE_OPTIONS, useValue: resolveOptions },
                    { provide: RESOLVE_DATA, useValue: resolveData },
                    // this is required to get the data from the service until the costs, profit, sales-volume api is ready
                    { provide: GET_DATA, useValue: this.getData },
                ],
                parent
            }
        );
    }

    getData(options: GetWidgetDataVariables, dataService: DashboardRefObjectDataService): Observable<GetWidgetDataResponse<GetWidgetDataResult>> {
        return dataService.refObjectCostAmount$.pipe(
            map(costs => {
                return {
                    hasError: false,
                    errors: undefined,
                    data: costs
                };
            })
        );
    }

}