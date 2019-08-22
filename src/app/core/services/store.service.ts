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
    const storedToken: string = localStorage.getItem(this.tokenKey);
    if (!storedToken) {
      throw new Error('no token found');
    }
    return storedToken;
  }
}
