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

export const LINE_CHART_OPTION_DEPOT: ChartOptions<'line'> = {
  responsive: false,
  maintainAspectRatio: false,
  scales: {
    x: {
      grid: {
        color: 'rgba(0, 0, 0, 0)',
        lineWidth: 1,
      },
      ticks: {
        display: true,
      },
    },
    y: {
      ticks: {
        display: true,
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
    legend: {
      display: false,
    },
    tooltip: {
      enabled: false,
    },
  },
};

export const LINE_CHART_OPTION_DEPOT2: ChartOptions<'line'> = {
  responsive: true,
  scales: {
    x: {
      type: 'linear',
      position: 'bottom',
      grid: {
        color: 'rgba(0, 0, 0, 0)',
        lineWidth: 1,
      },
      ticks: {
        display: true,
      },
    },
    y: {
      ticks: {
        display: true,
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
    legend: {
      display: false,
    },
    tooltip: {
      enabled: true,
    },
  },
};
