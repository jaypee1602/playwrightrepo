import { Injectable } from '@angular/core';
import { ActionItemStatusType } from '@app/shared/models/actionItems.model';
import { ActionItemsWSResponse } from '@app/shared/models/socket.model';
import { Message } from '@stomp/stompjs';
import { throwError } from 'rxjs';
import { RxStompService } from '../socket/rx-stomp.service';
import { ActionItemsService } from './action-items.service';
import { FinApiService } from './fin-api.service';

@Injectable({
  providedIn: 'root',
})
export class SocketService {
  constructor(
    private rxStompService: RxStompService,
    private finApiService: FinApiService,
    private actionItemsService: ActionItemsService,
  ) {}

  setUpWSQueueWebform(): void {
    this.rxStompService.watch('user/queue/webForm').subscribe((message: Message) => {
      try {
        const response: { webFormUrl: string } = JSON.parse(message.body);
        this.finApiService.redirectToWebForm(response.webFormUrl, true);
      } catch {
        throwError(() => "Response body isn't Json type");
      }
    });
  }

  setUpWSTopicActionItems(): void {
    this.rxStompService.watch('/topic/actionItems').subscribe((message: Message) => {
      try {
        const response: ActionItemsWSResponse = JSON.parse(message.body);
        this.setActionItemStateWithSocketResponse(response);
      } catch {
        throwError(() => "Response body isn't Json type");
      }
    });
  }

  setUpWSQueueRenewBankLogin(): void {
    this.rxStompService.watch('/user/queue/actionItems/renewBankLogin').subscribe((message: Message) => {
      try {
        const response: ActionItemsWSResponse = JSON.parse(message.body);
        this.setActionItemStateWithSocketResponse(response);
      } catch {
        throwError(() => "Response body isn't Json type");
      }
    });
  }

  private setActionItemStateWithSocketResponse(response: ActionItemsWSResponse): void {
    if (response.type === ActionItemStatusType.created) {
      this.actionItemsService.addActionItemsInList(response.actionItem);
      this.actionItemsService.addActionItem(response.actionItem);
      this.actionItemsService.addNotificationMessage(response.actionItem);
    } else if (response.type === ActionItemStatusType.resolved) {
      this.actionItemsService.deleteActionItem(response.actionItemId);
      this.actionItemsService.resolveNotificationMessage(response.actionItemId);
      this.actionItemsService.removeActionItemFromList(response.actionItemId);
    }
  }
}
