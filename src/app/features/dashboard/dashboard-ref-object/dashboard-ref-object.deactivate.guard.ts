import { Injectable } from '@angular/core';
import { CanDeactivate } from '@angular/router';
import { HttpCancelService } from '@app/shared/services/local/http-cancel.service';

@Injectable({ providedIn: 'root' })
export class DashboardRefObjectDeactivateGuard implements CanDeactivate<boolean> {
  constructor(private httpCancelService: HttpCancelService) {}

  public canDeactivate(): boolean {
    this.httpCancelService.cancelPendingRequests();
    return true;
  }
}
