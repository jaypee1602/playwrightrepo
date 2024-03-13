import { ActivatedRouteSnapshot, ResolveFn, RouterStateSnapshot } from '@angular/router';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';
import { TransactionFacadeService } from '@app/shared/services/facade/transaction-facade.service';
import { inject } from '@angular/core';

export const TransactionAssignResolver: ResolveFn<boolean> = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
  transactionFacadeService = inject(TransactionFacadeService),
): Observable<boolean> => {
  transactionFacadeService.loadTransactionAssigns();
  return transactionFacadeService.isTransactionAssignsLoading().pipe(take(1));
};
