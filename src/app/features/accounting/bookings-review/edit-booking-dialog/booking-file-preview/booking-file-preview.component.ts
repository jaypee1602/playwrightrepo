import { Component, Input } from '@angular/core';
import { InfoUnitService } from '@app/shared/services/local';

@Component({
  selector: 'do-booking-file-preview',
  templateUrl: './booking-file-preview.component.html',
})
export class BookingFilePreviewComponent {
  public filePreviewUrl: string;

  @Input() set fileDataId(id: number) {
    if (id) {
      this.infoUnitService.getFilePreviewUrl(id).subscribe((url) => {
        this.filePreviewUrl = url.fileURL;
      });
    } else {
      this.filePreviewUrl = null;
    }
  }

  constructor(private infoUnitService: InfoUnitService) {}
}
