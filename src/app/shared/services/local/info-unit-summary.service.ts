import { Injectable } from '@angular/core';
import { InformationUnit, JournalEntryDTO, JournalEntrySourceType, State } from '@app/shared/models';
import { EntityActions } from '@app/store/entities';
import { getCostCenters1byRefObjectId, getCostCenters2byRefObjectId } from '@app/store/entities/costCenters';
import { SummaryDialogComponent } from '@app/shared/components/summary-dialog/summary-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { PartnerService, RefObjectService } from '@app/shared/services/local';
import { InformationUnitsApiService } from '@app/shared/services/api';
import { PaymentInstanceFacadeService } from '@app/shared/services/facade/payment-instance-facade.service';
import { Store } from '@ngrx/store';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class InfoUnitSummaryService {
  constructor(
    private store: Store<State>,
    private dialog: MatDialog,
    private refObjectService: RefObjectService,
    private partnerService: PartnerService,
    private informationUnitsApiService: InformationUnitsApiService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
  ) {}

  openSummaryDialog(infoUnit: InformationUnit): void {
    this.getDataAndShowDialog(infoUnit);
  }

  async openSummaryDialogById(id: number): Promise<void> {
    const infoUnit = await this.informationUnitsApiService.getInformationUnitById(id).toPromise();

    this.getDataAndShowDialog(infoUnit);
  }

  getDataAndShowDialog(infoUnit: InformationUnit): void {
    const { id, refObjectId, costCenter1Id, costCenter2Id, partnerId } = infoUnit;

    this.loadCostCenters(refObjectId, costCenter1Id, costCenter2Id);

    this.dialog.open(SummaryDialogComponent, {
      width: '80%',
      height: '90vh',
      panelClass: ['summary-dialog'],
      backdropClass: 'summary-backdrop',
      data: {
        infoUnit,
        costCenters1$:
          refObjectId && costCenter1Id ? this.store.select(getCostCenters1byRefObjectId(refObjectId)) : null,
        costCenters2$:
          refObjectId && costCenter2Id ? this.store.select(getCostCenters2byRefObjectId(refObjectId)) : null,
        partner: partnerId ? this.partnerService.getPartnerByID(partnerId) : null,
        regularJournalEntries$: this.paymentInstanceFacadeService
          .getRegularJournalEntriesByInfoUnitId(id)
          .pipe(map((journalEntries) => this.getUPVJournalEntries(journalEntries))),
        sheduledJournalEntries$: this.paymentInstanceFacadeService
          .getScheduledJournalEntriesByInfoUnitId(id)
          .pipe(
            map((sheduledJournalEntries) =>
              sheduledJournalEntries.map(({ journalEntries, executionDateTime }) => ({
                journalEntries: this.getUPVJournalEntries(journalEntries),
                executionDateTime,
              })),
            ),
          ),
        paymentsForApproveAndValidate$:
          this.paymentInstanceFacadeService.getPaymentsForApproveAndValidateByInfoUnitId(id),
        isRefObjectTypePerson: this.refObjectService.isRefObjectTypePerson(infoUnit.refObjectId),
      },
    });
  }

  loadCostCenters(refObjectId: number, costCenter1Id: number, costCenter2Id: number): void {
    if (costCenter1Id || costCenter2Id) {
      this.store.dispatch(
        EntityActions.CostCentersActions.CostCentersLoad({
          refObjectId,
        }),
      );
    }
  }

  private getUPVJournalEntries(journalEntries: JournalEntryDTO[]): JournalEntryDTO[] {
    return journalEntries?.filter((journalEntry) => journalEntry?.sourceType === JournalEntrySourceType.UPV);
  }
}
