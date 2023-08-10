import { Injectable } from '@angular/core';
import { CanDeactivate } from '@angular/router';
import { HttpCancelService } from '@app/shared/services/local/http-cancel.service';
import { InfoUnitFacadeService } from '@app/shared/services/facade';

@Injectable({ providedIn: 'root' })
export class InfoUnitDeactivateGuard implements CanDeactivate<boolean> {
  constructor(
    private infoUnitFacadeService: InfoUnitFacadeService,
    private httpCancelService: HttpCancelService,
  ) {}

  public canDeactivate(): boolean {
    this.httpCancelService.cancelPendingRequests();
    this.infoUnitFacadeService.infoUnitClearState();
    return true;
  }
}
