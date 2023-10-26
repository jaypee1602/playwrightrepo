import { Component, EventEmitter, Input, Output } from '@angular/core';
import { EditBookingDialogData } from '@app/shared/models';

@Component({
  selector: 'do-booking-status-header',
  templateUrl: './booking-status-header.component.html',
  styleUrls: ['./booking-status-header.component.scss'],
})
export class BookingStatusHeaderComponent {
  @Input() public editBookingDialogData: EditBookingDialogData;

  @Input() public isEditJornalEntries: boolean;

  @Input() public isLoadingPayments: boolean;

  @Input() public isEditBookingInformation: boolean;

  @Input() public isLoadingJournalEntries: boolean;

  @Output() public nextJournalEntry = new EventEmitter<number>();

  @Output() public previousJournalEntry = new EventEmitter<number>();
}
