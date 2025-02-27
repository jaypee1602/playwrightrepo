import { OAuthService } from 'angular-oauth2-oidc';
import { getWebInstrumentations, initializeFaro, InternalLoggerLevel } from '@grafana/faro-web-sdk';
import { TracingInstrumentation, TracingInstrumentationOptions } from '@grafana/faro-web-tracing';
import { GetWebInstrumentationsOptions } from '@grafana/faro-web-sdk/dist/types/config';

import { FaroService } from '@app/shared/services/local/faro-service';
import { environment } from 'src/environments/environment';

import pckg from '../../package.json';

const webInstrumentationsOptions: GetWebInstrumentationsOptions = {
  captureConsole: true,
  captureConsoleDisabledLevels: []
};

const instrumentationOptions: TracingInstrumentationOptions = {
  instrumentationOptions: {
    propagateTraceHeaderCorsUrls: [
      /\.(app|stag)\.do24\.eu/, // activate trace headers for app and stag environments
    ],
  }
};

// eslint-disable-next-line @typescript-eslint/ban-types
export function faroInitializer(oAuthService: OAuthService, faroService: FaroService): Function | void {
  return async () => {
    if (!environment.api().telemetry) {
      return
    }

    faroService.setTransportRef(oAuthService.getAccessToken());

    const instrumentations = [
      ...getWebInstrumentations(webInstrumentationsOptions)
    ];

    // Only activate tracing for staging environment
    if (environment.environment === 'stag') {
      instrumentations.push(new TracingInstrumentation(instrumentationOptions));
    }

    initializeFaro({
      app: {
        name: 'do24',
        version: pckg.version,
      },
      instrumentations,
      transports: [
        faroService.saveTransportsRef,
      ],
    });
  };
}