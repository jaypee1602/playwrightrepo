import { UserService } from './../../core/services/user.service';
import {Component} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import {BreakpointObserver, Breakpoints} from '@angular/cdk/layout';
import {routesList} from '@app/constants';
import {canUpload, isUserAdmin} from '@app/core/store/user';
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
  canUpload$: Observable<boolean>;
  isUserAdmin$: Observable<boolean>;

  isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset)
    .pipe(
      map(result => result.matches)
    );

  constructor(
    private readonly store: Store<State>,
    private readonly breakpointObserver: BreakpointObserver,
    private readonly userService: UserService
  ) {
    this.routesList = routesList;
    this.user$ = this.userService.myUser$;
    this.canUpload$ = this.store.select(canUpload);
    this.isUserAdmin$ = this.store.select(isUserAdmin);
  }

  logout() {
    this.store.dispatch(logout());
  }

}
