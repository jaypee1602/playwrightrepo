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
import { LocalizedDatePipe } from '@app/shared/pipes/localized-date.pipe';
import { LocalizedCurrencyPipe } from '@app/shared/pipes/localized-currency.pipe';

interface CostsWidgeOptions {
  unitId: number;
}

interface CostsWidgeResult {
  unitWidgets: {
    unitId: number;
    profitAndLosses: {
      losses: {
        month: number;
        value: number;
      }[];
    };
  };
}

const query: TypedDocumentNode<CostsWidgeResult, CostsWidgeOptions> = gql`
  query unitWidgets($unitId: ID!) {
    unitWidgets(unitId: $unitId) {
      unitId
      profitAndLosses {
        losses {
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

const resolveData = (data: CostsWidgeResult): WidgetLineData => {
  if (!data) {
    return {
      total: 0,
      labels: [],
      data: [],
    };
  }

  const _year = DateTime.local().startOf('year');
  const year = _year.toFormat('yyyy');

  const chartData = data.unitWidgets.profitAndLosses.losses.map((i) => i.value);
  const labels = data.unitWidgets.profitAndLosses.losses.map((i) => _year.set({ month: i.month }).toJSDate());

  const firstLabel = data.unitWidgets.profitAndLosses.losses[0].month;

  const monthCount = data.unitWidgets.profitAndLosses.losses.length;
  const lastMonth = data.unitWidgets.profitAndLosses.losses[Math.max(0, monthCount - 1)];
  const lastMonthBefore = data.unitWidgets.profitAndLosses.losses[Math.max(0, monthCount - 2)];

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

export class CostsWidgetFactory {
  meta(): WidgetMeta {
    return {
      title: 'views.dashBoard.costs',
      total: true,
      difference: 'views.dashBoard.chartWidget.difference',
      differenceDirection: 'down',
      backgroundColor: '#FFCDB3',
      borderColor: '#FFAC80',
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
        // this is required to get the data from the service until the costs, costs, sales-volume api is ready
        { provide: GET_DATA, useValue: null },
      ],
      parent,
    });
  }
}
