import {
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import {InformationUnit, RefObject} from '@app/core/models';
import {UtilsService} from '@app/core/services';
import {SelectionModel} from '@angular/cdk/collections';

import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { MatTableDataSource, DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material';


export const DATE_FORMATS = {
  parse: {
    dateInput: 'DD.MM.YYYY',
  },
  display: {
    dateInput: 'DD.MM.YYYY',
    monthYearLabel: 'MMM YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMMM YYYY',
  },
};

@Component({
  selector: 'do-infounit-grid',
  templateUrl: './info-unit-grid.component.html',
  styleUrls: ['./info-unit-grid.component.scss'],
  providers: [
    {provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE]},
    {provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS},
  ]
})
export class InfoUnitGridComponent {

  dataSource: any;
  displayedColumns = ['status', 'previewColumn', 'created', 'fileName', 'source', 'category', 'refObject'];
  selection = new SelectionModel<any>(true, []);
  _isSelection = false;
  _isPreview = true;

  @Output() selectInfoUnit = new EventEmitter();
  @Output() previewMode = new EventEmitter();

  @Input() selectedInformationUnit: InformationUnit;

  @Input() refObjects: RefObject[];

  @Input() set informationUnits(informationUnits) {
    if (informationUnits) {
      this.initTable(informationUnits);
    }
  }

  @Input() set filter(filterValues) {
    if (filterValues) {
      this.dataSource.filter = filterValues;
    } else {
      if (this.dataSource) {
        this.dataSource.filter = '';
      }
    }
  }

  @Input() set isSelection(isSelection: boolean) {
    if (isSelection) {
      this._isSelection = true;
      this.displayedColumns = ['select', 'status', 'created', 'fileName', 'source', 'category', 'refObject'];
    }
  }

  @Input() set isPreview(isPreview: boolean) {
    if (!isPreview) {
      this._isPreview = false;
      this.displayedColumns = ['status', 'created', 'fileName', 'source', 'category', 'refObject'];
    }
  }

  constructor(private utilsService: UtilsService) {

  }

  onInfoUnitSelect(infoUnit: InformationUnit) {
    if (infoUnit.id !== (this.selectedInformationUnit && this.selectedInformationUnit.id)) {
      this.selectInfoUnit.emit(infoUnit);
    }
  }

  onSetPreviewMode(infoUnit: InformationUnit) {
    this.previewMode.emit(infoUnit);
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
    this.dataSource.filterPredicate = (infoUnits, filter) => {
      return infoUnits.refObjectId && infoUnits.refObjectId === filter.refObjectId
        || infoUnits.category && infoUnits.category === filter.categoryName;
    };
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

  getRefObjectName(id) {
    if (id) {
      const refObject = this.refObjects && this.refObjects.find(item => item.id === id);
      return refObject ? refObject.name ? refObject.name : refObject.firstName + ' ' + refObject.lastName : null;
    }
  }

  stringToDateFormatter(dateString: string): string {
    return this.utilsService.stringToDateFormatter(dateString);
  }

  /** Whether the number of selected elements matches the total number of rows. */
  isAllSelected() {
    if (!this.dataSource) {
      return;
    }
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  masterToggle() {
    if (!this.dataSource) {
      return;
    }
    this.isAllSelected() ?
      this.selection.clear() :
      this.dataSource.data.forEach(row => this.selection.select(row));
  }

  /** The label for the checkbox on the passed row */
  checkboxLabel(row?): string {
    if (!row) {
      return `${this.isAllSelected() ? 'select' : 'deselect'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.position + 1}`;
  }
}
