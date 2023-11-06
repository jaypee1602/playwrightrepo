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
    // this.filePreviewUrl = this.getFilePreviewUrl(editBookingDialogData?.informationUnit);
    if (editBookingDialogData?.informationUnit?.fileData?.id) {
      this.infoUnitService
        .getFilePreviewUrl(editBookingDialogData?.informationUnit?.fileData?.id)
        .subscribe((url) => {
          this.filePreviewUrl = url.fileURL;
        });
    }
  }

  constructor(private infoUnitService: InfoUnitService) {}

  private getFilePreviewUrl(informationUnit: InformationUnit): string {
    return informationUnit ? this.infoUnitService.getFileDataStreamUrl(informationUnit?.fileData?.id) : null;
  }
}
