import { inject } from '@angular/core';
import { HttpCancelService } from '@app/shared/services/local/http-cancel.service';
import { InfoUnitFacadeService } from '@app/shared/services/facade';

export const InfoUnitDeactivateGuard = (
  httpCancelService = inject(HttpCancelService),
  infoUnitFacadeService = inject(InfoUnitFacadeService),
) => {
  httpCancelService.cancelPendingRequests();
  infoUnitFacadeService.infoUnitClearState();
  return true;
};
