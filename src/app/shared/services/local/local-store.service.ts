import { Injectable } from '@angular/core';
import { STORED_TOKEN_KEY } from '@app/shared/constants/store.constants';

@Injectable({
  providedIn: 'root',
})
export class LocalStoreService {
  private tokenKey = STORED_TOKEN_KEY;

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  persist(key: string, data): void {
    if (!key) {
      throw new Error('No key provided for persist method.');
    }
    localStorage.setItem(key, data);
  }

  getPersisted(key: string): string {
    if (!key) {
      throw new Error('No key provided for getPersisted method.');
    }
    return localStorage.getItem(key);
  }

  removePersisted(key: string): void {
    if (!key) {
      throw new Error('No key provided for removePersisted method. Nothing was removed');
    }
    localStorage.removeItem(key);
  }

  retrieve(): string {
    return localStorage.getItem(this.tokenKey);
  }
}
