import {Pipe, PipeTransform} from '@angular/core';
import {Account} from '@app/core/models';


@Pipe({
  name: 'accountName',
})

export class AccountNamePipe implements PipeTransform {

  constructor() {
  }

  transform(id: number, accountsList: Account[]): string {
    if (!id && accountsList && !accountsList.length) {
      return null;
    }
    const account = accountsList && accountsList.find(item => item.id === id);
    return account && account.name;
  }
}
