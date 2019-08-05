import {
  Component,
  EventEmitter,
  Input,
  Output
} from '@angular/core';
import {ApiService} from '@app/core/services/api.service';
import {InformationUnit} from '@app/core/models/informationUnit.model';

@Component({
  selector: 'do-infounit-file-preview',
  templateUrl: './info-unit-file-preview.component.html',
  styleUrls: ['./info-unit-file-preview.component.scss']
})
export class InfoUnitFilePreviewComponent {
  previewFileUrl: string;
  fileName: string;

  @Input()
  set informationUnit(informationUnit: InformationUnit) {
    this.fileName = informationUnit.fileData.originalFileName;
    this.previewFileUrl = informationUnit.fileData && this.apiService.getFileDataStreamUrl(informationUnit.fileData.id);
  }

  @Output() previewMode = new EventEmitter();
  @Output() next = new EventEmitter();
  @Output() previous = new EventEmitter();

  constructor(private apiService: ApiService) {
  }
}
