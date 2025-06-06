import { Component, Input } from '@angular/core';
import { InfoUnitService } from '@app/shared/services/local';
import { InformationUnit } from '@app/shared/models';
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

  @Input() set informationUnit(informationUnit: InformationUnit) {
    if (
      informationUnit?.fileData?.contentType?.includes('text/xml') ||
      informationUnit?.fileData?.contentType === 'application/xml'
    ) {
      this.filePreviewUrl = undefined;
      this.documentGraphqlService
        .getXMLDocument(informationUnit?.id)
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
      if (informationUnit?.fileData?.id) {
        this.infoUnitService.getFilePreviewUrl(informationUnit?.fileData?.id).subscribe((url) => {
          this.filePreviewUrl = url.fileURL;
        });
      } else {
        this.filePreviewUrl = null;
      }
    }
  }

  constructor(
    private infoUnitService: InfoUnitService,
    private documentGraphqlService: DocumentGraphqlService,
  ) {}
}
