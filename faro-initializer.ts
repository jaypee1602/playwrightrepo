import { getWebInstrumentations, initializeFaro } from '@grafana/faro-web-sdk';

// eslint-disable-next-line @typescript-eslint/ban-types
export function faroInitializer(): Function {
  return async () => {
    initializeFaro({
      url: 'http://telemetry.stag.do24.eu/',
      apiKey: 'secret',
      app: {
        name: 'frontend',
        version: '1.0.0',
      },
      instrumentations: [
        ...getWebInstrumentations({ captureConsole: true, captureConsoleDisabledLevels: [] }),
      ],
    });
  };
}
