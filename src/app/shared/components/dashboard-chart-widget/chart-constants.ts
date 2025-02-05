import { ChartOptions } from 'chart.js';

export const CHART_COLORS = ['#8FCCB9', '#80A8FF', '#C680FF', '#FE7FB0', '#FF8080', '#FFAC80', '#FFD780'];

export enum GraphqlIntervalToChart {
  DAYS_10 = 'day',
  MONTHS_1 = 'week',
  MONTHS_3 = 'month',
  // eslint-disable-next-line @typescript-eslint/no-duplicate-enum-values
  MONTHS_6 = 'month',
  // eslint-disable-next-line @typescript-eslint/no-duplicate-enum-values
  YEARS_1 = 'month',
  YEARS_5 = 'year',
}

export const LINE_CHART_OPTION: ChartOptions<'line'> = {
  responsive: true,
  maintainAspectRatio: false,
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
  elements: {
    point: {
      radius: 0,
    },
    line: {
      tension: 0.1,
      borderWidth: 1.5,
    },
  },
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      enabled: false,
    },
  },
};

export const GENERAL_TIMELINE_CHART_OPTIONS: ChartOptions<'line'> = {
  responsive: false,
  maintainAspectRatio: false,
  locale: 'en-US',
  interaction: {
    intersect: false,
    mode: 'index',
  },
  scales: {
    x: {
      type: 'time',
      time: {
        parser: 'yyyy-MM-dd',
        unit: 'day',
        displayFormats: {
          day: 'dd',
          month: 'MMM',
        },
      },
      ticks: {
        display: true,
        font: {
          size: 10,
        },
      },
      grid: {
        color: 'rgba(0, 0, 0, 0)',
        lineWidth: 1,
      },
    },
    y: {
      beginAtZero: true,
      ticks: {
        display: true,
        callback(value, index, values) {
          return `${value} €`;
        },
      },
      position: 'right',
      grid: {
        borderDash: [1, 1],
        color: '#D2D9D9',
        lineWidth: 1,
        borderColor: 'white',
      },
    },
  },
  elements: {
    point: {
      radius: 0,
    },
    line: {
      tension: 0.1,
      borderWidth: 1.5,
    },
  },
  plugins: {
    tooltip: {
      backgroundColor: 'white',
      bodyColor: '#657373',
      borderColor: '#F0F2F2',
      borderWidth: 1,
      titleColor: '#022624',
      titleFont: { size: 14, weight: 'normal' },
      padding: 8,
      caretPadding: 10,
      displayColors: false,
      enabled: true,
      titleMarginBottom: 10,
      callbacks: {
        label(context) {
          const date = new Date(context.parsed.x).toLocaleDateString('en-US', {
            day: 'numeric',
          });
          const month = new Date(context.parsed.x).toLocaleDateString('en-US', {
            month: 'short',
          });
          return `${date} ${month}`;
        },
        title(tooltipItems) {
          let label = tooltipItems[0].dataset.label || '';

          if (label) {
            label += ': ';
          }
          if (tooltipItems[0].parsed.y !== null) {
            label += new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR' }).format(
              tooltipItems[0].parsed.y,
            );
          }
          return label;
        },
      },
    },
    legend: {
      display: false,
    },
  },
};

export const ALL_DEPOT_CHART = {
  ...GENERAL_TIMELINE_CHART_OPTIONS,
  elements: {
    ...GENERAL_TIMELINE_CHART_OPTIONS.elements,
    plugins: {
      tooltip: {},
      legend: {
        display: false,
      },
    },
  },
};

export const DEPOT_CHART = {
  ...GENERAL_TIMELINE_CHART_OPTIONS,
};
