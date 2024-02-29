import { Injectable } from '@angular/core';
import { AuthService } from '@app/auth/services/auth.service';
import { RxStomp, RxStompConfig } from '@stomp/rx-stomp';
import { LocalStoreService } from '../local/local-store.service';
import { myRxStompConfig } from './my-rx-stomp.config';

@Injectable({
  providedIn: 'root',
})
export class RxStompService extends RxStomp {
  public token = null;

  constructor(
    private storeService: LocalStoreService,
    private authService: AuthService,
  ) {
    super();
    this.activateSocket();
  }

  private activateSocket(): void {
    const rxStompConfig: RxStompConfig = {
      beforeConnect: (stompClient) => {
        this.token = this.authService.decodedAccessToken || this.storeService.retrieve();
        stompClient.configure({
          ...myRxStompConfig,
          brokerURL: `${myRxStompConfig.brokerURL}?auth_token=${this.token}`,
        });
      },
    };
    this.configure(rxStompConfig);
    this.activate();
  }
}
