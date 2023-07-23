import { Injectable } from '@angular/core';
import { CanActivate } from '@angular/router';
import { Observable, of } from 'rxjs';
import { Store, select } from '@ngrx/store';
import { catchError, finalize, skipWhile, switchMap, take } from 'rxjs/operators';
import { State } from '@app/core/store';
import { getCommonAccounts } from '@app/core/entities';
import { LoaderService } from '@app/shared/services/local';
import { Account } from '@app/shared/models';

@Injectable()
export class InitGuard implements CanActivate {
  constructor(private store: Store<State>, private loaderService: LoaderService) {}

  getFromStore(): Observable<Account[]> {
    this.loaderService.isLoading.next(true);
    return this.store.pipe(
      select(getCommonAccounts),
      skipWhile((data) => data && !data.length),
      take(1),
    );
  }

  canActivate(): Observable<boolean> {
    return this.getFromStore().pipe(
      switchMap(() => of(true)),
      catchError(() => of(false)),
      finalize(() => this.loaderService.isLoading.next(false)),
    );
  }
}
