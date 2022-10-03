import { Component, Input } from '@angular/core';
import { InformationUnit } from '@app/core/models';
import { InfoUnitService } from '@app/core/services';
import { EditBookingDialogData } from '../edit-booking-dialog.component';

@Component({
  selector: 'do-booking-file-preview',
  templateUrl: './booking-file-preview.component.html',
  styleUrls: ['./booking-file-preview.component.scss'],
})
export class BookingFilePreviewComponent {
  public filePreviewUrl: string;

  @Input() set editBookingDialogData(editBookingDialogData: EditBookingDialogData) {
    this.filePreviewUrl = this.getFilePreviewUrl(editBookingDialogData?.informationUnit);
  }

  constructor(private infoUnitService: InfoUnitService) {}

  private getFilePreviewUrl(informationUnit: InformationUnit): string {
    return informationUnit ? this.infoUnitService.getFileDataStreamUrl(informationUnit?.fileData?.id) : null;
  }
}
