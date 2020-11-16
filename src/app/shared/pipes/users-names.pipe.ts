import {Pipe, PipeTransform} from '@angular/core';
import {UserService} from '@app/core/services/user.service';


@Pipe({
  name: 'usersNamesPipe',
})

export class UsersNamesPipe implements PipeTransform {

  constructor(
    private userService: UserService
  ) {
  }

  transform(usersIds: number[]): string {
    if (usersIds && !usersIds.length) {
      return null;
    }
    return this.userService.getUsersEmails(usersIds);
  }
}
