import { Component, EventEmitter, Input, Output } from '@angular/core';
import { InformationUnit } from '@app/core/models';
import { InfoUnitService } from '@app/core/services';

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
    this.previewFileUrl =
      informationUnit.fileData && this.infoUnitService.getFileDataStreamUrl(informationUnit.fileData.id);
  }

  get informationUnit(): InformationUnit {
    return this._informationUnit;
  }

  @Output() previewMode = new EventEmitter();

  @Output() next = new EventEmitter();

  @Output() previous = new EventEmitter();

  constructor(private infoUnitService: InfoUnitService) {}
}
