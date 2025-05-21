import { TranslateLoader } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';

import { de } from './locales/de';
import { en } from './locales/en';
import { es } from './locales/es';

const languages = { en, de, es };

export class CustomTranslateLoader implements TranslateLoader {
  public getTranslation(lang: string): Observable<unknown> {
    return of(languages[lang]);
  }
}
