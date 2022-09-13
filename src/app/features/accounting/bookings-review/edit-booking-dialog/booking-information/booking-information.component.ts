import { Component, Input } from '@angular/core';
import { EditBookingDialogData } from '../edit-booking-dialog.component';

@Component({
  selector: 'do-booking-information',
  templateUrl: './booking-information.component.html',
  styleUrls: ['./booking-information.component.scss'],
})
export class BookingInformationComponent {
  constructor() {}

  @Input() public editBookingDialogData: EditBookingDialogData;
}
