import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { InfoUnitFacadeService } from '@app/shared/services/facade';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class InformationUnitResolver implements Resolve<boolean> {
  constructor(private infoUnitFacadeService: InfoUnitFacadeService) {}

  public resolve(): Observable<boolean> {
    return this.infoUnitFacadeService.getInfoUnitsIsLoading().pipe(take(1));
  }
}
