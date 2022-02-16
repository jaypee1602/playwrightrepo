import { Component, Input } from '@angular/core';
import { InformationUnit } from '@app/core/models';

@Component({
  selector: 'do-summary',
  templateUrl: './summary.component.html',
  styleUrls: ['./summary.component.scss'],
})
export class SummaryComponent {
  _initData: Partial<InformationUnit> = {};

  _updatedData: Partial<InformationUnit> = {};

  infoUnit: Partial<InformationUnit>;

  @Input() set initData(initData: Partial<InformationUnit>) {
    this._initData = initData;
    this.infoUnit = { ...this._initData, ...this._updatedData };
  }

  @Input() set updatedData(updatedData: Partial<InformationUnit>) {
    this._updatedData = updatedData;
    this.infoUnit = { ...this._initData, ...this._updatedData };
  }

  @Input() step: string;
}
