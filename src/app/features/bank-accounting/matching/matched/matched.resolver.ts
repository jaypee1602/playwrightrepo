import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn, RouterStateSnapshot } from '@angular/router';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';
import { MatchingFacadeService } from '../matching-facade.service';

export const MatchedResolver: ResolveFn<boolean> = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
  matchingFacadeService = inject(MatchingFacadeService),
): Observable<boolean> => {
  matchingFacadeService.loadMatchings();
  return matchingFacadeService.isMatchingsLoading().pipe(take(1));
};
