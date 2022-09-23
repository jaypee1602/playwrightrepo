import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve } from '@angular/router';
import { InfoUnitFacadeService } from '@app/shared/services/info-unit/info-unit-facade.service';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class InformationUnitResolver implements Resolve<boolean> {
  constructor(private infoUnitFacadeService: InfoUnitFacadeService) {}

  public resolve(route: ActivatedRouteSnapshot): Observable<boolean> {
    const infoUnitStatus = route.data?.infoUnitStatus;
    this.infoUnitFacadeService.loadInfoUnits(infoUnitStatus?.min, infoUnitStatus?.max);
    return this.infoUnitFacadeService.getInfoUnitsIsLoading().pipe(take(1));
  }
}
