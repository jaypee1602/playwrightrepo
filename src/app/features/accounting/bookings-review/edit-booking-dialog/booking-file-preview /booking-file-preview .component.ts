import { Component, Input } from '@angular/core';
import { EditBookingDialogData, InformationUnit } from '@app/shared/models';
import { InfoUnitService } from '@app/shared/services/local';

@Component({
  selector: 'do-booking-file-preview',
  templateUrl: './booking-file-preview.component.html',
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
