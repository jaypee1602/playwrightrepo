import { Component, EventEmitter, Input, Output } from '@angular/core';
import { EditBookingDialogData } from '../edit-booking-dialog.component';

@Component({
  selector: 'do-booking-status-header',
  templateUrl: './booking-status-header.component.html',
  styleUrls: ['./booking-status-header.component.scss'],
})
export class BookingStatusHeaderComponent {
  @Input() public editBookingDialogData: EditBookingDialogData;

  @Input() public isEditJornalEntries: boolean;

  @Input() public isEditBookingInformation: boolean;

  @Input() public isLoadingJournalEntries: boolean;

  @Output() public nextJournalEntry = new EventEmitter<number>();

  @Output() public previousJournalEntry = new EventEmitter<number>();
}
