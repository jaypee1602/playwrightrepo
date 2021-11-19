import { TranslateLoader } from '@ngx-translate/core';
import { Observable } from 'rxjs';

import { en } from './locales/en';
import { de } from './locales/de';
import { es } from './locales/es';

const languages = { en, de, es };
export class CustomTranslateLoader implements TranslateLoader {
  public getTranslation(lang: string): Observable<unknown> {
    return new Observable((observer) => {
      observer.next(languages[lang]);
      observer.complete();
    });
  }
}
