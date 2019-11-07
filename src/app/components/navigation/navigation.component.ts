import {Component} from '@angular/core';
import {BreakpointObserver, Breakpoints} from '@angular/cdk/layout';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import {logout} from '@app/core/store/auth/auth.actions';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {routesList} from '@app/constants';

@Component({
  selector: 'do-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.scss']
})
export class NavigationComponent {

  routesList: any;

  isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset)
    .pipe(
      map(result => result.matches)
    );

  constructor(
    private breakpointObserver: BreakpointObserver,
    private store: Store<State>
  ) {
    this.routesList = routesList;
  }

  logout() {
    this.store.dispatch(logout());
  }

}
