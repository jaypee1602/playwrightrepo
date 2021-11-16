import { Component } from '@angular/core';
import { routesList } from '@app/constants';
import { User } from '@app/core/models';
import { Observable } from 'rxjs';
import { UserService } from '@app/core/services';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { logout } from '@app/core/store/auth/auth.actions';

@Component({
  selector: 'do-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent {
  user$: Observable<User>;

  routesList = routesList;

  constructor(private readonly store: Store<State>, private readonly userService: UserService) {
    this.user$ = this.userService.myUser$;
  }

  logout(): void {
    this.store.dispatch(logout());
  }
}
