import { OAuthService } from 'angular-oauth2-oidc';
import { getWebInstrumentations, initializeFaro } from '@grafana/faro-web-sdk';
import { TracingInstrumentation, TracingInstrumentationOptions } from '@grafana/faro-web-tracing';
import { GetWebInstrumentationsOptions } from '@grafana/faro-web-sdk/dist/types/config';

import { FaroService } from '@app/shared/services/local/faro-service';
import { environment } from 'src/environments/environment';

import pckg from '../../package.json';

const webInstrumentationsOptions: GetWebInstrumentationsOptions = {
  captureConsole: true,
  captureConsoleDisabledLevels: [],
};

const instrumentationOptions: TracingInstrumentationOptions = {
  instrumentationOptions: {
    propagateTraceHeaderCorsUrls: [
      /\.(app|stag)\.do24\.eu/, // activate trace headers for app and stag environments
    ],
  },
};

export function faroInitializer(oAuthService: OAuthService, faroService: FaroService) {
  return async () => {
    if (!environment.api().telemetry) {
      return;
    }

    faroService.setTransportRef(oAuthService.getAccessToken());

    const instrumentations = [...getWebInstrumentations(webInstrumentationsOptions)];

    // Only activate tracing for staging and production environment
    if (environment.environment === 'stag' || environment.environment === 'prod') {
      instrumentations.push(new TracingInstrumentation(instrumentationOptions));
    }

    initializeFaro({
      app: {
        name: 'do24',
        version: pckg.version,
      },
      instrumentations,
      transports: [faroService.saveTransportsRef],
    });
  };
}
