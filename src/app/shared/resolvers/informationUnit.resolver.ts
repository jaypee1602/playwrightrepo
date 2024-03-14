import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn, RouterStateSnapshot } from '@angular/router';
import { InfoUnitFacadeService } from '@app/shared/services/facade';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';

export const InformationUnitResolver: ResolveFn<boolean> = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
  infoUnitFacadeService = inject(InfoUnitFacadeService),
): Observable<boolean> => infoUnitFacadeService.getInfoUnitsIsLoading().pipe(take(1));
