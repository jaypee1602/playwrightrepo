import { inject } from '@angular/core';
import { HttpCancelService } from '@app/shared/services/local/http-cancel.service';

export const UsersPermissionsDeactivateGuard = () => {
  const httpCancelService = inject(HttpCancelService);
  httpCancelService.cancelPendingRequests();
  return true;
};
