import { TranslateLoader } from '@ngx-translate/core';
import { Observable } from 'rxjs';

import { en } from './locales/en';
import { de } from './locales/de';
import { es } from './locales/es';

const languages = { en, de, es };
export class CustomTranslateLoader implements TranslateLoader {
  public getTranslation(): Observable<unknown> {
    // let lang = window.navigator.language;
    let lang = 'de';
    lang = lang === 'de' || lang === 'es' ? lang : 'en';
    return new Observable((observer) => {
      observer.next(languages[lang]);
      observer.complete();
    });
  }
}
