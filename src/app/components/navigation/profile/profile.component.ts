import { Component, EventEmitter, Input, Output } from '@angular/core';
import { routesList } from '@app/constants';
import { User } from '@app/core/models';

@Component({
  selector: 'do-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent {
  routesList = routesList;

  @Input() user: User;

  @Output() logout = new EventEmitter();

  onLogout(): void {
    this.logout.emit();
  }
}
