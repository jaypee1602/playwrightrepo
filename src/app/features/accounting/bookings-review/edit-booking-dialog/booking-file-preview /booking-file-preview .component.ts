import { Component, Input } from '@angular/core';
import { EditBookingDialogData } from '@app/shared/models';
import { InfoUnitService } from '@app/shared/services/local';

@Component({
  selector: 'do-booking-file-preview',
  templateUrl: './booking-file-preview.component.html',
})
export class BookingFilePreviewComponent {
  public filePreviewUrl: string;

  @Input() set editBookingDialogData(editBookingDialogData: EditBookingDialogData) {
    if (editBookingDialogData?.informationUnit?.fileData?.id) {
      this.infoUnitService
        .getFilePreviewUrl(editBookingDialogData?.informationUnit?.fileData?.id)
        .subscribe((url) => {
          this.filePreviewUrl = url.fileURL;
        });
    }
  }

  constructor(private infoUnitService: InfoUnitService) {}
}
