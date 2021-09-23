import { TranslateLoader } from '@ngx-translate/core';
import { Observable } from 'rxjs';

import { en } from './locales/en';
import { de } from './locales/de';
import { esp } from './locales/esp';

const languages = { en, de, esp };
export class CustomTranslateLoader implements TranslateLoader {
  public getTranslation(lang: string): Observable<unknown> {
    return new Observable((observer) => {
      observer.next(languages[lang]);
      observer.complete();
    });
  }
}
