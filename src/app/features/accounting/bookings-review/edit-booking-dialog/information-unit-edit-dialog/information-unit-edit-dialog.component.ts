import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { routesList } from '@app/constants';
import { EditBookingDialogComponent } from '../edit-booking-dialog.component';

@Component({
  selector: 'do-information-unit-edit-dialog',
  templateUrl: './information-unit-edit-dialog.component.html',
  styleUrls: ['./information-unit-edit-dialog.component.scss'],
})
export class InformationUnitEditDialogComponent {
  constructor(
    @Inject(MAT_DIALOG_DATA)
    public informationUnitEditDialogData: { informationUnitId: number },
    public informationUnitEditDialogRef: MatDialogRef<InformationUnitEditDialogComponent>,
    public editBookingDialogRef: MatDialogRef<EditBookingDialogComponent>,
    private router: Router,
  ) {}

  public redirectToWorkflow(): void {
    const infoUnitId = this.informationUnitEditDialogData?.informationUnitId;
    this.router.navigate([routesList.unifiedProcessView], {
      queryParams: { infoUnitId },
      queryParamsHandling: 'merge',
    });
  }
}
