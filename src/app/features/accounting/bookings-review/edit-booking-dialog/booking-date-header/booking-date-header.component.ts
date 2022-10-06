import { Component, Input } from '@angular/core';
import { EditBookingDialogData } from '../edit-booking-dialog.component';

@Component({
  selector: 'do-booking-date-header',
  templateUrl: './booking-date-header.component.html',
  styleUrls: ['./booking-date-header.component.scss'],
})
export class BookingDateHeaderComponent {
  @Input() editBookingDialogData: EditBookingDialogData;
}
