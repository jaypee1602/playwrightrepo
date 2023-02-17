import { ChartOptions } from 'chart.js';

export const LINE_CHART_OPTION: ChartOptions<'line'> = {
  responsive: true,
  maintainAspectRatio: false,
  events: [],
  scales: {
    x: {
      display: false,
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
