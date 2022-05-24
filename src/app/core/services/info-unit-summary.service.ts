import { Injectable } from '@angular/core';
import { Accounting, InformationUnit } from '@app/core/models';
import {
  EntityActions,
  getCostCenters1byRefObjectId,
  getCostCenters2byRefObjectId,
} from '@app/core/entities';
import { SummaryDialogComponent } from '@app/shared/components/summary-dialog/summary-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { JournalEntryService, PartnerService, RefObjectService, ApiService } from '@app/core/services';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { of } from 'rxjs';
import { PaymentInstanceFacadeService } from './paymentInstance/payment-instance-facade.service';

@Injectable({
  providedIn: 'root',
})
export class InfoUnitSummaryService {
  constructor(
    private store: Store<State>,
    private dialog: MatDialog,
    private journalEntryService: JournalEntryService,
    private refObjectService: RefObjectService,
    private partnerService: PartnerService,
    private apiService: ApiService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
  ) {}

  openSummaryDialog(infoUnit: InformationUnit): void {
    this.getDataAndShowDialog(infoUnit);
  }

  async openSummaryDialogById(id: number): Promise<void> {
    const infoUnit = await this.apiService.getInformationUnitById(id).toPromise();

    this.getDataAndShowDialog(infoUnit);
  }

  getDataAndShowDialog(infoUnit: InformationUnit): void {
    console.log(infoUnit, 'infoUnit');
    const { id, refObjectId, costCenter1Id, costCenter2Id, partnerId, accounting } = infoUnit;

    this.loadCostCenters(refObjectId, costCenter1Id, costCenter2Id);

    /// this.loadJournalEntries(id, refObjectId, accounting);

    this.dialog.open(SummaryDialogComponent, {
      width: '80%',
      height: '90vh',
      panelClass: ['summary-dialog'],
      backdropClass: 'summary-backdrop',
      data: {
        infoUnit,
        costCenters1$:
          refObjectId && costCenter1Id ? this.store.select(getCostCenters1byRefObjectId, refObjectId) : null,
        costCenters2$:
          refObjectId && costCenter2Id ? this.store.select(getCostCenters2byRefObjectId, refObjectId) : null,
        partner: partnerId ? this.partnerService.getPartnerByID(partnerId) : null,
        regularJournalEntries$: this.paymentInstanceFacadeService.getRegularJournalEntriesByInfoUnitId(id),
        sheduledJournalEntries$: this.paymentInstanceFacadeService.getSheduledJournalEntriesByInfoUnitId(id),
        // refObjectId && accounting.bookingIds.length
        //   ? this.journalEntryService.getJournalEntriesByInfoUnitId(id)
        //   : null,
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

  loadJournalEntries(id: number, refObjectId: number, accounting: Accounting) {
    if (refObjectId && accounting.bookingIds.length) {
      this.journalEntryService.loadJournalEntriesByInfoUnitId(id);
    }
  }
}
