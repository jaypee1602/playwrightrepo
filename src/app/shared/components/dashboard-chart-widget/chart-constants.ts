import { ChartOptions } from 'chart.js';

export const LINE_CHART_OPTION: ChartOptions<'line'> = {
  responsive: true,
  maintainAspectRatio: false,
  events: [],
  scales: {
    x: {
      position: { y: 0 },
      grid: {
        color: 'rgba(0, 0, 0, 0)',
        borderColor: '#6C9190',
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
