import { Injector } from '@angular/core';
import { gql, TypedDocumentNode } from 'apollo-angular';
import { DateTime } from 'luxon';
import { GetWidgetDataVariables, WidgetMeta } from '../../common/interface';
import {
  LineWidgetComponent,
  WidgetLineData,
  WidgetLineOptions,
} from '../../common/line-widget/line-widget.component';
import { GET_DATA, META, QUERY, RESOLVE_DATA, RESOLVE_OPTIONS, UNIT_ID } from '../../common/tokens';
import { LocalizedCurrencyPipe } from '@app/shared/pipes/localized-currency.pipe';
import { LocalizedDatePipe } from '@app/shared/pipes/localized-date.pipe';
import { LanguageService } from '@app/shared/services/local';

interface SalesVolumeWidgeOptions {
  unitId: number;
}

interface SalesVolumeWidgeResult {
  unitWidgets: {
    unitId: number;
    profitAndLosses: {
      income: {
        month: number;
        value: number;
      }[];
    };
  };
}

const query: TypedDocumentNode<SalesVolumeWidgeResult, SalesVolumeWidgeOptions> = gql`
  query unitWidgets($unitId: ID!) {
    unitWidgets(unitId: $unitId) {
      unitId
      profitAndLosses {
        income {
          month
          value
        }
      }
    }
  }
`;

const resolveOptions = (options: WidgetLineOptions): GetWidgetDataVariables => {
  return options;
};

const resolveData = (data: SalesVolumeWidgeResult): WidgetLineData => {
  if (!data) {
    return {
      total: 0,
      labels: [],
      data: [],
    };
  }

  const _year = DateTime.local().startOf('year');
  const year = _year.toFormat('yyyy');

  const chartData = data.unitWidgets.profitAndLosses.income.map((i) => i.value);
  const labels = data.unitWidgets.profitAndLosses.income.map((i) => _year.set({ month: i.month }).toJSDate());

  const firstLabel = data.unitWidgets.profitAndLosses.income[0].month;

  const monthCount = data.unitWidgets.profitAndLosses.income.length;
  const lastMonth = data.unitWidgets.profitAndLosses.income[Math.max(0, monthCount - 1)];
  const lastMonthBefore = data.unitWidgets.profitAndLosses.income[Math.max(0, monthCount - 2)];

  let growthRate = (100 / lastMonthBefore.value) * lastMonth.value;
  if (lastMonthBefore.value === 0 && lastMonth.value > 0) growthRate = 100;
  if (lastMonthBefore.value === 0 && lastMonth.value < 0) growthRate = -100;
  if (isNaN(growthRate) || !isFinite(growthRate)) growthRate = 0;

  const total = chartData.reduce((curr, v) => curr + v, 0);

  return {
    total,
    difference: Math.round(growthRate),
    labels: labels,
    data: chartData,
    xAxis: [[`months.${firstLabel}`, year], 'views.dashBoard.today'],
  };
};

export class SalesVolumeWidgetFactory {
  meta(): WidgetMeta {
    return {
      title: 'views.dashBoard.salesVolume',
      total: true,
      difference: 'views.dashBoard.chartWidget.difference',
      backgroundColor: 'rgba(6, 89, 85, 0.25)',
      borderColor: '#065955',
    };
  }

  create(): new () => LineWidgetComponent {
    return LineWidgetComponent;
  }

  injector(parent: Injector, unitId: number) {
    return Injector.create({
      providers: [
        { provide: META, useValue: this.meta() },
        { provide: UNIT_ID, useValue: unitId },
        { provide: QUERY, useValue: query },
        { provide: RESOLVE_OPTIONS, useValue: resolveOptions },
        { provide: RESOLVE_DATA, useValue: resolveData },
        //
        { provide: LocalizedCurrencyPipe, useValue: parent.get(LocalizedCurrencyPipe) },
        { provide: LocalizedDatePipe, useValue: parent.get(LocalizedDatePipe) },
        // this is required to get the data from the service until the costs, profit, sales-volume api is ready
        { provide: GET_DATA, useValue: null },
      ],
      parent,
    });
  }
}
