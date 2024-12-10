import { FaroService } from '@app/shared/services/local/faro-service';
import { getWebInstrumentations, initializeFaro } from '@grafana/faro-web-sdk';
import { OAuthService } from 'angular-oauth2-oidc';
import { environment } from 'src/environments/environment';

// eslint-disable-next-line @typescript-eslint/ban-types
export function faroInitializer(oAuthService: OAuthService, faroService: FaroService): Function | void {
  return async () => {
    console.log('faro init', environment.api().telemetry, faroService, oAuthService.getAccessToken());
    if (!environment.api().telemetry) {
      console.log('faro rejected', environment.api().telemetry);
      return
    }

    console.log('faro launched', environment.api().telemetry);

    faroService.setTransportRef(oAuthService.getAccessToken());

    initializeFaro({
      app: {
        name: 'do24',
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
