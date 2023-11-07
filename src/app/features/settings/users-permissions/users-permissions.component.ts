import { Component } from '@angular/core';
import { routesList } from '@app/shared/constants';

@Component({
  selector: 'do-users-permissions',
  templateUrl: './users-permissions.component.html',
  styleUrls: ['./users-permissions.component.scss'],
})
export class UsersPermissionsComponent {
  public routesList: typeof routesList = routesList;
}
