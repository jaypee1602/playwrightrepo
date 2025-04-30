import { AsyncPipe, NgIf } from '@angular/common';
import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DEPOT_CHART_OPTIONS } from '@app/shared/components/dashboard-chart-widget/chart-constants';
import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';
import { SharedModule } from '@app/shared/shared.module';
import { NgIcon, provideIcons } from '@ng-icons/core';
import * as baselineIcons from '@ng-icons/material-icons/baseline';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TealUIErrorComponent, TealUISkeletonComponent } from '@teal-ui';
import { ChartConfiguration, ChartType, ChartTypeRegistry, ScriptableContext, TooltipItem } from 'chart.js';
import { NgChartsModule } from 'ng2-charts';
import {
  BehaviorSubject,
  catchError,
  combineLatest,
  distinctUntilChanged,
  filter,
  map,
  mergeMap,
  Observable,
  of,
  tap,
} from 'rxjs';
import { DashboardRefObjectDataService } from '../../dashboard-ref-object-data.service';
import { WidgetDataService } from '../dashboard-ref-object-widget.service';
import {
  GetWidgetDataResult,
  GetWidgetDataVariables,
  WidgetDataFetcher,
  WidgetDataResolver,
  WidgetOptionsResolver,
} from '../interface';
import { GET_DATA, META, QUERY, RESOLVE_DATA, RESOLVE_OPTIONS, UNIT_ID } from '../tokens';
import { LocalizedCurrencyPipe } from '@app/shared/pipes/localized-currency.pipe';
import { LocalizedDatePipe } from '@app/shared/pipes/localized-date.pipe';

export type WidgetDataLineItem = {
  name: string;
  value: number;
  currency?: string;
}[];

export interface WidgetLineData {
  total?: number | undefined;
  difference?: number | undefined;
  labels?: (string | Date)[];
  xAxis?: (string | string[])[];
  yAxis?: (string | string[])[];
  data?: number[];
}

export interface WidgetLineOptions {
  unitId: number;
}

@UntilDestroy()
@Component({
  selector: 'do-line-widget',
  templateUrl: './line-widget.component.html',
  styleUrls: ['./line-widget.component.scss'],
  standalone: true,
  imports: [
    NgIf,
    AsyncPipe,
    MatProgressSpinnerModule,
    TealUIErrorComponent,
    TealUISkeletonComponent,
    SharedModule,
    NgChartsModule,
    NgIcon,
  ],
  viewProviders: [provideIcons({ ...baselineIcons })],
})
export class LineWidgetComponent implements OnInit {
  // @ViewChild('canvasChart', { static: false }) chart?: ElementRef<HTMLCanvasElement>;

  public lineChartType: ChartType = 'line';
  public lineChartData: ChartConfiguration['data'];
  public lineChartOptions: ChartConfiguration['options'] = {
    ...DEPOT_CHART_OPTIONS,
    scales: {
      x: {
        position: { y: 0 },
        grid: {
          color: 'rgba(0, 0, 0, 0)',
          lineWidth: 1,
        },
        ticks: {
          display: false,
        },
      },
      y: {
        display: false,
        beginAtZero: true,
      },
    },
    plugins: {
      ...DEPOT_CHART_OPTIONS.plugins,
      tooltip: {
        ...DEPOT_CHART_OPTIONS.plugins.tooltip,
        callbacks: {
          label: (context) => {
            return this.localizedDatePipe.transform(context.label, 'MMM yyyy');
          },
          title: (tooltipItems) => {
            return this.localizedCurrencyPipe.transform(tooltipItems[0].parsed.y);
          },
        },
      },
    },
    interaction: {
      mode: 'index',
      intersect: false,
    },
  };

  options$ = new BehaviorSubject<Omit<WidgetLineOptions, 'unitId' | 'limit'>>({
    orderBy: PageOrder.Descending,
  });

  loading$ = new BehaviorSubject<boolean>(true);

  hasError$ = new BehaviorSubject<boolean>(false);
  data$ = new BehaviorSubject<WidgetLineData>(null);

  private hovered$ = new BehaviorSubject<Pick<
    TooltipItem<keyof ChartTypeRegistry>,
    'dataIndex' | 'datasetIndex' | 'raw' | 'label' | 'formattedValue'
  > | null>(null);

  private meta = inject(META);
  private unitId = inject(UNIT_ID);
  private query = inject(QUERY);
  private resolveOptions: WidgetOptionsResolver<WidgetLineOptions> = inject(RESOLVE_OPTIONS);
  private resolveData: WidgetDataResolver<WidgetLineData> = inject(RESOLVE_DATA);
  private getDataByWidget?: WidgetDataFetcher<GetWidgetDataResult, GetWidgetDataVariables> = inject(GET_DATA);
  private dataService: WidgetDataService = inject(WidgetDataService);
  private refObjectDataService: DashboardRefObjectDataService = inject(DashboardRefObjectDataService);

  private localizedCurrencyPipe: LocalizedCurrencyPipe = inject(LocalizedCurrencyPipe);
  private localizedDatePipe: LocalizedDatePipe = inject(LocalizedDatePipe);

  firstLabels$ = this.data$.pipe(
    map((data) => {
      if ((data?.xAxis ?? []).length === 0) {
        return [];
      }
      const first = data.xAxis[0];
      return Array.isArray(first) ? first : [first];
    }),
  );

  lastLabels$ = this.data$.pipe(
    map((data) => {
      if ((data?.xAxis ?? []).length === 0) {
        return [];
      }
      const last = data.xAxis[data.xAxis.length - 1];
      return Array.isArray(last) ? last : [last];
    }),
  );

  get unitId$(): Observable<number> {
    return of(this.unitId);
  }

  ngOnInit(): void {
    this.init();
  }

  init(): void {
    this.data$
      .pipe(
        untilDestroyed(this),
        filter((data) => !!data),
        map((data) => {
          return {
            labels: data.labels,
            datasets: [
              {
                fill: true,
                borderColor: '#657373',
                backgroundColor: (ctx: ScriptableContext<any>) => {
                  const c2d = ctx.chart.canvas.getContext('2d');
                  const gradient = c2d.createLinearGradient(0, 0, 0, 200);
                  gradient.addColorStop(0, 'rgba(101, 115, 115,0.25)');
                  gradient.addColorStop(1, 'rgba(101, 115, 115,0.00)');
                  return gradient;
                },
                data: data.data,
              },
            ],
          };
        }),
      )
      .subscribe((chartData) => {
        this.lineChartData = chartData;
      });

    combineLatest([this.unitId$, this.options$])
      .pipe(
        untilDestroyed(this),
        distinctUntilChanged(),
        tap(() => this.loading$.next(true)), // always set loading to true
        mergeMap(([unitId, options]) => {
          // build the options depending on the widget
          const resolvedOptions = this.resolveOptions({ ...options, unitId });

          // if the widget has a custom data fetcher, use it
          // otherwise use the default data service
          if (this.getDataByWidget) {
            return this.getDataByWidget(resolvedOptions, this.refObjectDataService);
          }

          return this.dataService.getData<GetWidgetDataResult, GetWidgetDataVariables>(
            this.query,
            resolvedOptions,
          );
        }),
        map(({ data, hasError, errors }) => {
          return {
            data: hasError ? null : this.resolveData(data), // if no errors, resolve the data
            hasError,
            errors,
          };
        }),
        catchError(() => {
          return of({
            hasError: true,
            loading: false,
            data: null,
          });
        }),
      )
      .subscribe(({ data, hasError }) => {
        this.hasError$.next(hasError);
        this.data$.next(data);
        this.loading$.next(false);
      });
  }

  get total$() {
    return this.data$.pipe(map((data) => data?.total));
  }

  get hasTotal(): boolean {
    return this.meta.total !== undefined;
  }

  get hasTotalTitle(): boolean {
    return typeof this.meta.total === 'string' && this.meta.total.length > 0;
  }

  get difference$() {
    return this.data$.pipe(map((data) => data?.difference));
  }

  get hasDifference(): boolean {
    return this.meta.difference !== undefined;
  }

  get hasDifferenceText(): boolean {
    return typeof this.meta.difference === 'string' && this.meta.difference.length > 0;
  }

  get differenceClasses$() {
    return this.difference$.pipe(
      map((difference) => {
        const base = ['line-widget-difference-value'];

        const upClass =
          this.meta.differenceDirection !== 'down' ? ['positive', 'trend-up'] : ['negative', 'trend-up'];
        const downClass =
          this.meta.differenceDirection === 'down' ? ['positive', 'trend-down'] : ['negative', 'trend-down'];

        if (difference && difference > 0) {
          base.push(...upClass);
        } else if (difference && difference < 0) {
          base.push(...downClass);
        } else {
          base.push('arrow-neutral');
        }

        return base;
      }),
    );
  }
}
