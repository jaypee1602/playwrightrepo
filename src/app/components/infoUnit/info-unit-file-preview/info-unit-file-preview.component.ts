import { Component, EventEmitter, Input, Output } from '@angular/core';
import { InformationUnit, Pageable } from '@app/core/models';
import { InfoUnitService } from '@app/core/services';
import { InfoUnitFacadeService } from '@app/shared/services/info-unit/info-unit-facade.service';
import { untilDestroyed } from '@ngneat/until-destroy';
import {Observable} from "rxjs";

@Component({
  selector: 'do-infounit-file-preview',
  templateUrl: './info-unit-file-preview.component.html',
  styleUrls: ['./info-unit-file-preview.component.scss'],
})
export class InfoUnitFilePreviewComponent {
  previewFileUrl: string;

  _informationUnit: InformationUnit;

  @Input() set informationUnit(informationUnit: InformationUnit) {
    this._informationUnit = informationUnit;
    if(informationUnit) {
      this.isLoading = false;
    }
    this.previewFileUrl =
      informationUnit.fileData && this.infoUnitService.getFileDataStreamUrl(informationUnit.fileData.id);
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

  paginationData: Pageable;

  isFirstElementSelected: boolean;

  isLastElementSelected: boolean;

  isLoading = false;

  constructor(
    private infoUnitService: InfoUnitService,
    private infoUnitFacadeService: InfoUnitFacadeService,
  ) {
    this.infoUnitFacadeService
      .getInfoUnitsPagination()
      .pipe(untilDestroyed(this))
      .subscribe((pagination: Pageable) => {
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
}
