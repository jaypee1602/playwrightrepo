import { Injectable } from '@angular/core';
import { RxStomp } from '@stomp/rx-stomp';
import { StoreService } from '../store.service';

@Injectable({
  providedIn: 'root',
})
export class RxStompService extends RxStomp {
  public token = null;

  constructor(private storeService: StoreService) {
    super();
    this.token = this.storeService.retrieve();
  }
}
