import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StoreService {

  constructor() {
  }

  private tokenKey = 'access_token';

  persist(key: string, data: any) {
    if (!key) {
      throw new Error('No key provided for persist method.');
    }
    localStorage.setItem(key, data);
  }

  getPersisted(key: string) {
    if (!key) {
      throw new Error('No key provided for getPersisted method.');
    }
    return localStorage.getItem(key);
  }

  removePersisted(key: string) {
    if (!key) {
      throw new Error('No key provided for removePersisted method. Nothing was removed');
    }
    localStorage.removeItem(key);
  }

  store(token: string) {
    localStorage.setItem(this.tokenKey, token);
  }

  retrieve() {
    return localStorage.getItem(this.tokenKey);
  }

  remove() {
    localStorage.removeItem(this.tokenKey);
  }
}
