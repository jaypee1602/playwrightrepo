import {
  Component,
  EventEmitter,
  Input,
  Output, ViewChild
} from '@angular/core';
import { MatPaginator, MatTableDataSource, MatSort } from '@angular/material';

import { InformationUnit } from '@app/core/models/informationUnit.model';
import { UtilsService } from '@app/core/services';

@Component({
    selector: 'do-infounit-grid',
    templateUrl: './info-unit-grid.component.html',
    styleUrls: ['./info-unit-grid.component.scss']
})
export class InfoUnitGridComponent {

  dataSource: any;
  _informationUnits: InformationUnit[];
  displayedColumns: string[];

  // @Input() informationUnits: InformationUnit[];
  @Input() selectedInformationUnit: InformationUnit;

  @Output() selectInfoUnit = new EventEmitter();
  @Output() previewMode = new EventEmitter();

  @Input() set informationUnits(informationUnits) {
    console.log('informationUnits', informationUnits);
    this._informationUnits = informationUnits;
    if (this._informationUnits) {
      this.displayedColumns = ['status', 'created', 'fileName', 'source', 'category', 'refObject'];
      this.initTable(this._informationUnits);
    }
  }

  constructor(private utilsService: UtilsService) {

  }

  onInfoUnitSelect(infoUnit: InformationUnit){
      this.selectInfoUnit.emit(infoUnit);
  }
  onSetPreviewMode(infoUnit: InformationUnit){
      this.previewMode.emit(infoUnit);
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
  }

  statusRenderer(status) {
    switch (status) {
      case 50:
        return 'cloud_queue';
      case 100:
        return 'error_outline';
      case 150:
        return 'check';
      case 200:
        return 'panorama_fish_eye';
      case 300:
        return 'visibility';
      case 350:
        return 'check_box';
      case 400:
        return 'attach_money';
      default:
        return '';
    }
  }

  stringToDateFormatter(dateString: string): string {
    return this.utilsService.stringToDateFormatter(dateString);
  }
}
