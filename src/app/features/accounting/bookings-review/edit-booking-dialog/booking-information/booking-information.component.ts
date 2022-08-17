import { Component, Input } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { EditBookingDialogData } from '../edit-booking-dialog.component';
import { InformationUnitEditDialogComponent } from '../information-unit-edit-dialog/information-unit-edit-dialog.component';

@Component({
  selector: 'do-booking-information',
  templateUrl: './booking-information.component.html',
  styleUrls: ['./booking-information.component.scss'],
})
export class BookingInformationComponent {
  constructor(private dialog: MatDialog) {}

  @Input() public editBookingDialogData: EditBookingDialogData;

  public editInformationUnit() {
    this.dialog.open(InformationUnitEditDialogComponent, {
      maxWidth: '450px',
      panelClass: '',
      data: {
        informationUnitId: this.editBookingDialogData?.informationUnit?.id,
      },
    });
  }
}
