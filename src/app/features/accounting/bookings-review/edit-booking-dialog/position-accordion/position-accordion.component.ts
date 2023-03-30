import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TAX_TYPES } from '@app/constants';
import { JournalEntry } from '@app/core/models';
import { EditBookingDialogData } from '../edit-booking-dialog.component';

@Component({
  selector: 'do-position-accordion',
  templateUrl: './position-accordion.component.html',
  styleUrls: ['./position-accordion.component.scss'],
})
export class PositionAccordionComponent {
  @Input() public showAllPosition: boolean;

  @Input() public selectedScheduledDateTab: number;

  @Input() public editBookingDialogData: EditBookingDialogData;

  @Output() public review = new EventEmitter<JournalEntry>();

  public getVatTypeLabelById(id: string): string {
    return TAX_TYPES.find((item) => item.id === id)?.label || '-';
  }
}
