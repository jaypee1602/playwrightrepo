import { Component, EventEmitter, Input, Output } from '@angular/core';
import { routesList } from '@app/constants';
import { User } from '@app/core/models';
import { Observable } from 'rxjs';

@Component({
  selector: 'do-profile-inline',
  templateUrl: './profile-inline.component.html',
  styleUrls: ['./profile-inline.component.scss'],
})
export class ProfileInlineComponent {
  user$: Observable<User>;

  routesList = routesList;

  @Input() user: User;

  @Output() logout = new EventEmitter();

  onLogout(): void {
    this.logout.emit();
  }
}
