import { Component, Input } from '@angular/core';
import { InformationUnit, InfoUnitStatusString, StatusChanges } from '@app/shared/models';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'do-document-activities',
  templateUrl: './document-activities.component.html',
  styleUrls: ['./document-activities.component.scss'],
})
export class DocumentActivitiesComponent {
  statusChanges = {
    created: {
      active: false,
      executingUserId: null,
      created: null,
      name: this.translateService.instant('labels.created'),
    },
    ascertainedValidated: {
      active: false,
      executingUserId: null,
      created: null,
      name: this.translateService.instant('infoUnit.ascertainmentValidated'),
    },
    serviceValidated: {
      active: false,
      executingUserId: null,
      created: null,
      name: this.translateService.instant('infoUnit.serviceValidated'),
    },
    paymentApproved: {
      active: false,
      executingUserId: null,
      created: null,
      name: this.translateService.instant('labels.approvedForPayment'),
    },
    matched: {
      active: false,
      executingUserId: null,
      created: null,
      name: this.translateService.instant('labels.matched'),
    },
  };

  @Input() isImportantDocument: boolean;

  @Input() set infoUnit(infoUnit: InformationUnit) {
    if (!infoUnit) {
      return;
    }
    const { statusChanges = [], status, updated } = infoUnit;

    if (status === InfoUnitStatusString.PAYMENT_APPROVED) {
      this.statusChanges.paymentApproved = {
        active: true,
        executingUserId: statusChanges[0].executingUserId,
        created: updated,
        name: this.statusChanges.paymentApproved.name,
      };
    }

    // eslint-disable-next-line no-plusplus
    for (let i = statusChanges.length - 1; i >= 0; i--) {
      const curr: StatusChanges = statusChanges[i];
      const { executingUserId, created } = curr;
      if (curr.newStatus === InfoUnitStatusString.MATCHED) {
        this.statusChanges.matched = {
          active: true,
          executingUserId,
          created,
          name: this.statusChanges.matched.name,
        };
      } else if (curr.newStatus === InfoUnitStatusString.PAYMENT_APPROVED) {
        this.statusChanges.paymentApproved = {
          active: true,
          executingUserId,
          created,
          name: this.statusChanges.paymentApproved.name,
        };
      } else if (curr.newStatus === InfoUnitStatusString.SERVICE_VALIDATED) {
        this.statusChanges.serviceValidated = {
          active: true,
          executingUserId,
          created,
          name: this.statusChanges.serviceValidated.name,
        };
      } else if (curr.newStatus === InfoUnitStatusString.ASCERTAINMENT_VALIDATED) {
        this.statusChanges.ascertainedValidated = {
          active: true,
          executingUserId,
          created,
          name: this.statusChanges.ascertainedValidated.name,
        };
      } else if (curr.newStatus === InfoUnitStatusString.UPLOADED) {
        this.statusChanges.created = {
          active: true,
          executingUserId,
          created,
          name: this.statusChanges.created.name,
        };
      }
    }
  }

  constructor(private translateService: TranslateService) {}
}
