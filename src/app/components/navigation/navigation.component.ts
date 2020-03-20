import {Component} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable} from 'rxjs';
import {routesList} from '@app/constants';
import {getMyUser} from '@app/core/store/user';
import {logout} from '@app/core/store/auth/auth.actions';
import {User} from '@app/core/models';

@Component({
  selector: 'do-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.scss']
})
export class NavigationComponent {

  routesList: any;
  user$: Observable<User>;

  constructor(
    private store: Store<State>
  ) {
    this.routesList = routesList;
    this.user$ = this.store.select(getMyUser);
  }

  logout() {
    this.store.dispatch(logout());
  }

}
