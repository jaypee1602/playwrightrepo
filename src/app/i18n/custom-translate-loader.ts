import { TranslateLoader } from '@ngx-translate/core';
import { Observable } from 'rxjs';

import { en } from './locales/en';
import { de } from './locales/de';

const languages = { en, de };
export class CustomTranslateLoader implements TranslateLoader {
  public getTranslation(lang: string): Observable<any> {
    return new Observable(observer => {
      observer.next(languages[lang]);
      observer.complete();
    });
  }
}
