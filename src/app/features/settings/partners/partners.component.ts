import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { PartnerService } from '@app/core/services';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { Partner } from '@app/core/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-partners',
  templateUrl: './partners.component.html',
  styleUrls: ['./partners.component.scss'],
})
export class PartnersComponent {
  partners: Partner[] = [];

  creditors: Partner[] = [];

  debtors: Partner[] = [];

  isLoadingPartners$: Observable<boolean>;

  selectedPartner: Partner;

  constructor(private confirmDialogService: ConfirmDialogService, private partnerService: PartnerService) {
    this.isLoadingPartners$ = this.partnerService.isLoading$;

    this.partnerService.debtors$.pipe(untilDestroyed(this)).subscribe((debtors) => {
      this.debtors = debtors;
    });

    this.partnerService.creditors$.pipe(untilDestroyed(this)).subscribe((creditors) => {
      this.creditors = creditors;
    });

    this.partnerService.partners$.pipe(untilDestroyed(this)).subscribe((partners) => {
      this.partners = partners;
    });
  }

  onSelectPartnerForEdit(partner: Partner): void {
    this.selectedPartner = partner;
  }

  onUpsertPartner(partner: Partial<Partner>): void {
    this.partnerService.upsertPartner(partner);
  }

  onDeletePartner(partner: Partner): void {
    const { id } = partner;
    this.confirmDialogService
      .open('views.dialogues.deletePartner', undefined, undefined, 'dialog-danger')
      .pipe(untilDestroyed(this))
      .subscribe((result) => {
        if (result) {
          this.partnerService.deletePartner(id);
          this.checkDeletedPartner(id);
        }
      });
  }

  checkDeletedPartner(partnerId: number): void {
    if (this.selectedPartner && this.selectedPartner.id === partnerId) {
      this.selectedPartner = null;
    }
  }

  onResetForm(): void {
    this.selectedPartner = null;
  }
}
