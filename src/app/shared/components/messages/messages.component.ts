import { Component, Input } from '@angular/core';
import { MessageTypes } from './messags.enum';

@Component({
  selector: 'do-messages',
  templateUrl: './messages.component.html',
  styleUrls: ['./messages.component.scss'],
})
export class MessagesComponent {
  @Input() messageType: MessageTypes = null;

  @Input() withIcon = false;

  @Input() title: string = null;

  @Input() description: string = null;

  public readonly messageTypes = MessageTypes;
}
