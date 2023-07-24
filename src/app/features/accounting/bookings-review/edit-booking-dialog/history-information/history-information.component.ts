import { Component, Input } from '@angular/core';
import { EditBookingDialogData } from '@app/shared/models';

@Component({
  selector: 'do-history-information',
  templateUrl: './history-information.component.html',
  styleUrls: ['./history-information.component.scss'],
})
export class HistoryInformationComponent {
  @Input() public editBookingDialogData: EditBookingDialogData;
}
