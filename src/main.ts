import { enableProdMode, LOCALE_ID } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { registerLocaleData } from '@angular/common';
import localeDe from '@angular/common/locales/de';

import { AppModule } from '@app/app.module';
import { environment } from './environments/environment';

if (environment.production) {
  enableProdMode();
}

registerLocaleData(localeDe);

platformBrowserDynamic([{ provide: LOCALE_ID, useValue: 'de' }])
  .bootstrapModule(AppModule)
  .catch((err) => console.error(err));
