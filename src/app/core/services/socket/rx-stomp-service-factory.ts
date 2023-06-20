import { RxStompService } from './rx-stomp.service';
import { myRxStompConfig } from './my-rx-stomp.config';
import { StoreService } from '../store.service';

export function rxStompServiceFactory() {
  const rxStomp = new RxStompService(new StoreService());
  myRxStompConfig.brokerURL = `${myRxStompConfig.brokerURL}?auth_token=${rxStomp?.token}`;
  rxStomp.configure(myRxStompConfig);
  rxStomp.activate();
  return rxStomp;
}
