import { Pipe, PipeTransform } from '@angular/core';
import { User } from '@app/shared/models';

@Pipe({
  name: 'userInitials',
})
export class UserInitialsPipe implements PipeTransform {
  transform(user: User): string {
    if (!user) {
      return '';
    }
    if (user.firstName) {
      return `${user.firstName.charAt(0).toLocaleUpperCase()}${
        user.lastName ? user.lastName.charAt(0).toLocaleUpperCase() : ''
      }`;
    }
    return user.email.charAt(0).toLocaleUpperCase();
  }
}
