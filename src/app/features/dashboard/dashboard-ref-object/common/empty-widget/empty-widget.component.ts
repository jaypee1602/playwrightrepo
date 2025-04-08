import { AsyncPipe, NgIf } from "@angular/common";
import { Component, inject, OnInit } from "@angular/core";
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { PageOrder } from "@app/shared/grapql/graphql-types/general.type.type";
import { SharedModule } from "@app/shared/shared.module";
import { UntilDestroy, untilDestroyed } from "@ngneat/until-destroy";
import { TealUIButtonComponent, TealUIButtonGroupComponent, TealUIErrorComponent, TealUISkeletonComponent } from "@teal-ui";
import { BehaviorSubject, catchError, combineLatest, debounce, debounceTime, distinctUntilChanged, map, mergeMap, Observable, of, switchMap, tap } from "rxjs";
import { QUERY, RESOLVE_DATA, RESOLVE_OPTIONS, META, UNIT_ID, GET_DATA } from "../tokens";
import { GetWidgetDataResponse, GetWidgetDataVariables, WidgetDataFetcher, WidgetDataResolver, WidgetOptionsResolver } from "../interface";
import { DashboardRefObjectDataService } from "../../dashboard-ref-object-data.service";
import { WidgetDataService } from "../dashboard-ref-object-widget.service";
import { DashboardService } from "@app/features/dashboard/dashboard.service";

export type WidgetDataEmptyItem = {
    name: string;
    value: number;
    additional?: string;
    currency?: string;
};

export type WidgetEmptyData = {
    total?: number | undefined;
    difference?: number | undefined;
    items: WidgetDataEmptyItem[];
}

export type WidgetEmptyOptions = {
    unitId: number,
}

// extends WidgetBase<WidgetEmptyData, WidgetEmptyOptions>

@UntilDestroy()
@Component({
    selector: 'do-empty-widget',
    templateUrl: './empty-widget.component.html',
    styleUrls: ['./empty-widget.component.scss'],
    standalone: true,
    imports: [
        NgIf,
        AsyncPipe,
        MatProgressSpinnerModule,
        TealUIErrorComponent,
        TealUISkeletonComponent,
        TealUIButtonComponent,
        TealUIButtonGroupComponent,
        SharedModule,
    ]
})
export class EmptyWidgetComponent {


    constructor(protected service: DashboardService) { }

    addWidget() {
        this.service.addWidgets$.next(true);
    }

}

