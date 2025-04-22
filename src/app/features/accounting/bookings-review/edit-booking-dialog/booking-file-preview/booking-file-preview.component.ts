import { Component, Input } from '@angular/core';
import { InfoUnitService } from '@app/shared/services/local';
import { FileData } from '@app/shared/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { DocumentGraphqlService } from '@app/shared/services/graphql';
import { EN16931Invoice } from '@app/shared/grapql/graphql-types';

@UntilDestroy()
@Component({
  selector: 'do-booking-file-preview',
  templateUrl: './booking-file-preview.component.html',
})
export class BookingFilePreviewComponent {
  public filePreviewUrl: string;

  fileXML: EN16931Invoice;

  protected isContentTypeXML: boolean;

  @Input() set fileData(fileData: FileData) {
    if (fileData?.contentType === 'text/xml') {
      this.filePreviewUrl = undefined;
      this.documentGraphqlService
        .getXMDocument(fileData?.id)
        .pipe(untilDestroyed(this))
        .subscribe({
          next: (value) => {
            this.isContentTypeXML = true;
            this.fileXML = value;
          },
          error: () => {
            this.isContentTypeXML = true;
          },
        });
    } else {
      this.isContentTypeXML = false;
      this.fileXML = undefined;
      if (fileData?.id) {
        this.infoUnitService.getFilePreviewUrl(fileData.id).subscribe((url) => {
          this.filePreviewUrl = url.fileURL;
        });
      } else {
        this.filePreviewUrl = null;
      }
    }
  }

  @Input() set fileDataId(id: number) {}

  constructor(
    private infoUnitService: InfoUnitService,
    private documentGraphqlService: DocumentGraphqlService,
  ) {}
}
