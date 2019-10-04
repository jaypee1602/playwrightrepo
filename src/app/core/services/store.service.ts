import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StoreService {

  constructor() {
  }

  private tokenKey = 'token';

  store(token: string) {
    localStorage.setItem(this.tokenKey, token);
  }

  retrieve() {
    return localStorage.getItem(this.tokenKey);;
  }

  remove() {
    localStorage.removeItem(this.tokenKey);
  }
}
