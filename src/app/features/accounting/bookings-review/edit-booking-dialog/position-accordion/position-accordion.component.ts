import { Component, Input } from '@angular/core';
import { EditBookingDialogData } from '../edit-booking-dialog.component';

@Component({
  selector: 'do-position-accordion',
  templateUrl: './position-accordion.component.html',
  styleUrls: ['./position-accordion.component.scss'],
})
export class PositionAccordionComponent {
  @Input() public editBookingDialogData: EditBookingDialogData;
}
