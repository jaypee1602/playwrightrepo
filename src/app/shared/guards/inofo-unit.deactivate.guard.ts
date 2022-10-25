import { Injectable } from '@angular/core';
import { CanDeactivate } from '@angular/router';
import { InfoUnitFacadeService } from '../services/info-unit/info-unit-facade.service';

@Injectable({ providedIn: 'root' })
export class InfoUnitDeactivateGuard implements CanDeactivate<boolean> {
  constructor(private infoUnitFacadeService: InfoUnitFacadeService) {}

  public canDeactivate(): boolean {
    this.infoUnitFacadeService.infoUnitClearState();
    return true;
  }
}
