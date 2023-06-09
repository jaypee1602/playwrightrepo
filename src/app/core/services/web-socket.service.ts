import { Injectable } from '@angular/core';
import { AuthService } from '@app/auth/services/auth.service';
import { StoreService } from '@app/core/services/store.service';
import { BehaviorSubject } from 'rxjs';
import { environment } from 'src/environments/environment';
import * as Stomp from 'stompjs';

@Injectable({
  providedIn: 'root',
})
export class WebSocketService {
  stompClient = null;

  private notificationSubject = new BehaviorSubject<any>(null);

  notificationObservable = this.notificationSubject.asObservable();

  constructor(private authService: AuthService, private storeService: StoreService) {}

  connect() {
    const token = this.authService.decodedAccessToken || this.storeService.retrieve();
    const url = `${environment.api().ws}?auth_token=${token}`;
    const stompClient = Stomp.client(url);

    const connectCallback = function () {
      console.warn('connected');
      //   stompClient.subscribe('/topic/informationUnits', () => {
      //     console.warn('/topic/informationUnits');
      //   });

      stompClient.subscribe('/topic/time', () => {
        console.warn('/topic/time');
      });
    };

    stompClient.connect({}, connectCallback);

    return this.notificationObservable;

    // const token = this.authService.decodedAccessToken || this.storeService.retrieve();
    // // console.warn(token);
    // const socket = new SockJS('http://localhost:2368/api/v1/ws', null, {
    //   headers: { Authorization: `Bearer ${token}` },
    // });
    //
    // this.stompClient = webstomp.over(socket);
    //
    // console.info('socket', this.stompClient);
    // const _this = this;
    //
    // this.stompClient.connect({ Authorization: `Bearer ${token}` }, function () {
    //   console.info('connected');
    //   _this.getTopic();
    // });
    // return this.notificationObservable;
  }

  getTopic() {
    const token = this.authService.decodedAccessToken || this.storeService.retrieve();
    this.stompClient.sub(
      `/topic`,
      {},
      { Authorization: `Bearer ${token}` },
      (res) => {
        this.notificationSubject.next(res);
      },
      {},
    );
  }

  disconnect() {
    if (this.stompClient) {
      this.stompClient.disconnect();
    }
  }
}
