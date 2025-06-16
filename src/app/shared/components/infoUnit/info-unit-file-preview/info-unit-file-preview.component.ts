import { Component, EventEmitter, Input, Output } from '@angular/core';
import { EN16931Invoice } from '@app/shared/grapql/graphql-types';
import { InformationUnit, Paging } from '@app/shared/models';
import { GeneralApiService } from '@app/shared/services/api';
import { InfoUnitFacadeService } from '@app/shared/services/facade';
import { DocumentGraphqlService } from '@app/shared/services/graphql';
import { InfoUnitService } from '@app/shared/services/local';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-infounit-file-preview',
  templateUrl: './info-unit-file-preview.component.html',
  styleUrls: ['./info-unit-file-preview.component.scss'],
})
export class InfoUnitFilePreviewComponent {
  previewFileUrl: string;

  fileXML: EN16931Invoice;

  _informationUnit: InformationUnit;

  isContentTypeXML: boolean;

  @Input() navigation = true;

  @Input() set informationUnit(informationUnit: InformationUnit) {
    this._informationUnit = informationUnit;
    if (informationUnit) {
      this.isLoading = false;
    }
    if (informationUnit?.fileData?.id) {
      if (
        informationUnit?.fileData?.contentType?.includes('text/xml') ||
        informationUnit?.fileData?.contentType === 'application/xml'
      ) {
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
        this.infoUnitService.getFilePreviewUrl(informationUnit?.fileData?.id).subscribe((url) => {
          this.previewFileUrl = url.fileURL;
        });
      }
    }

    this.infoUnitFacadeService
      .getInfoUnits()
      .pipe(untilDestroyed(this))
      .subscribe((infoUnits) => {
        this.isFirstElementSelected = this.informationUnit?.id === infoUnits[0].id;
        this.isLastElementSelected = this.informationUnit?.id === infoUnits[infoUnits.length - 1].id;
      });
  }

  get informationUnit(): InformationUnit {
    return this._informationUnit;
  }

  @Output() previewMode = new EventEmitter();

  @Output() next = new EventEmitter();

  @Output() previous = new EventEmitter();

  paginationData: Paging;

  isFirstElementSelected: boolean;

  isLastElementSelected: boolean;

  isLoading = false;

  constructor(
    private infoUnitService: InfoUnitService,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private documentGraphqlService: DocumentGraphqlService,
    private generalApiService: GeneralApiService,
  ) {
    this.infoUnitFacadeService
      .getInfoUnitsPagination()
      .pipe(untilDestroyed(this))
      .subscribe((pagination: Paging) => {
        this.paginationData = pagination;
      });
  }

  public disableNextButton(): boolean {
    return (
      Math.ceil(this.paginationData.totalElements / this.paginationData.pageSize - 1) ===
        this.paginationData.currentPageNumber && this.isLastElementSelected
    );
  }

  public disablePrevButton() {
    return !this.paginationData.isHasPreviousPage && this.isFirstElementSelected;
  }

  downloadXML() {
    this.generalApiService.getFilePreviewUrl(this._informationUnit.fileData.id).subscribe((data) => {
      this.generalApiService.downloadXml(data.fileURL, this._informationUnit.fileData.originalFileName);
    });
  }
}
