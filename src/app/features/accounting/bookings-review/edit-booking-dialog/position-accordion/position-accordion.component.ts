import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { TAX_TYPES } from '@app/shared/constants';
import {
  CostCenter,
  EditBookingDialogData,
  JournalEntry,
  JournalEntryStatus,
  PaymentInstance,
  PaymentInstanceStatusString,
} from '@app/shared/models';
import { AccountService, RefObjectService } from '@app/shared/services/local';

@Component({
  selector: 'do-position-accordion',
  templateUrl: './position-accordion.component.html',
  styleUrls: ['./position-accordion.component.scss'],
})
export class PositionAccordionComponent implements OnInit {
  @Input() public showAllPosition: boolean;

  @Input() public selectedScheduledDateTab: string;

  @Input() public editBookingDialogData: EditBookingDialogData;

  @Output() public review = new EventEmitter<JournalEntry>();

  @Input() costCenters: CostCenter[] = [];

  public isIncomingInvoice: boolean;

  public isRefObjectTypePerson: boolean;

  public paymentInstanceStatusString = PaymentInstanceStatusString;

  public journalEntryStatus = JournalEntryStatus;

  constructor(
    private refObjectService: RefObjectService,
    private accountService: AccountService,
  ) { }

  ngOnInit(): void {
    const { informationUnit, refObjectId } = this.editBookingDialogData;
    if (informationUnit?.category) {
      this.isIncomingInvoice = this.accountService.isIncomingInvoiceOrCostContract(informationUnit.category);
    }

    if (refObjectId) {
      this.isRefObjectTypePerson = this.refObjectService.isRefObjectTypePerson(refObjectId);
    }
  }

  public getVatTypeLabelById(id: string): string {
    return TAX_TYPES.find((item) => item.id === id)?.label || '-';
  }

  getSelectedDatePayments(paymentInstances: PaymentInstance[] | undefined) {
    return paymentInstances?.filter((item) => {
      return (
        item.journalEntries[0][this.editBookingDialogData.dateType].substring(0, 7) ===
        this.selectedScheduledDateTab.substring(0, 7)
      );
    });
  }
}
