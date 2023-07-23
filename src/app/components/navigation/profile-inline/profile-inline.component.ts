import { Component, EventEmitter, Input, Output } from '@angular/core';
import { routesList } from '@app/shared/constants';
import { User } from '@app/shared/models';

@Component({
  selector: 'do-profile-inline',
  templateUrl: './profile-inline.component.html',
  styleUrls: ['./profile-inline.component.scss'],
})
export class ProfileInlineComponent {
  routesList = routesList;

  @Input() user: User;

  @Output() logout = new EventEmitter();

  onLogout(): void {
    this.logout.emit();
  }
}
