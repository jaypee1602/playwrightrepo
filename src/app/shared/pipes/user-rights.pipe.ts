import { Pipe, PipeTransform } from '@angular/core';
import { FormControl } from '@angular/forms';
import { User, UserRights, UserRole } from '@app/shared/models';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';

@Pipe({
  name: 'userRights',
})
export class UserRightsPipe implements PipeTransform {
  transform(
    allUsers: User[],
    userRights: UserRights[],
    userCtrl: FormControl,
    selectedUsers: User[],
  ): Observable<User[]> {
    const notUsersAdminRights = userRights.filter((rights) => !rights?.roles.includes(UserRole.ADMIN));
    const filteredUsers = allUsers
      ?.filter((user) =>
        notUsersAdminRights.some((notUsersAdminRight) => notUsersAdminRight?.userId === user.id),
      )
      ?.filter((user) => !selectedUsers?.find(({ id }) => user?.id === id));
    return userCtrl?.valueChanges.pipe(
      startWith(null),
      map((user: string) =>
        user ? filteredUsers?.filter(({ email }) => email?.includes(user)) : filteredUsers,
      ),
    );
  }
}
