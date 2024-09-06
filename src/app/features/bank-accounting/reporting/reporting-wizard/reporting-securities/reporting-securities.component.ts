import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTableModule } from '@angular/material/table';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';

const ELEMENT_DATA = [
  {
    name: 'Immobilie 1',
    unit: 'Mushnik 1',
    bank: 'BOG',
    purchasePrice: '300000',
    marketValue: '444444',
  },
];

@UntilDestroy()
@Component({
  selector: 'app-reporting-securities',
  templateUrl: './reporting-securities.component.html',
  styleUrls: ['./reporting-securities.component.scss'],
  standalone: true,
  imports: [TranslateModule, MatTableModule, MatCheckboxModule, NgClass],
})
export class ReportingSecuritiesComponent {
  public displayedColumns: string[] = ['name', 'unit', 'bank', 'purchasePrice', 'marketValue'];

  public dataSource = ELEMENT_DATA;
}
