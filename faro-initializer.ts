import { FaroService } from '@app/shared/services/local/faro-service';
import { getWebInstrumentations, initializeFaro } from '@grafana/faro-web-sdk';
import { OAuthService } from 'angular-oauth2-oidc';

// eslint-disable-next-line @typescript-eslint/ban-types
export function faroInitializer(oAuthService: OAuthService, faroService: FaroService): Function {
  return async () => {
    faroService.setTransportRef(oAuthService.getAccessToken());

    initializeFaro({
      url: 'https://telemetry.stag.do24.eu/',
      apiKey: 'secret',
      app: {
        name: 'frontend',
        version: '1.0.0',
      },
      instrumentations: [
        ...getWebInstrumentations({ captureConsole: true, captureConsoleDisabledLevels: [] }),
      ],
      transports: [
        faroService.saveTransportsRef,
      ]
    });
  };
}
