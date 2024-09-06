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
    bank: '300000',
    amount: '444444',
  },
];

@UntilDestroy()
@Component({
  selector: 'app-reporting-liabilities',
  templateUrl: './reporting-liabilities.component.html',
  styleUrls: ['./reporting-liabilities.component.scss'],
  standalone: true,
  imports: [TranslateModule, MatTableModule, MatCheckboxModule, NgClass],
})
export class ReportingLiabilitiesComponent {
  public displayedColumns: string[] = ['name', 'unit', 'bank', 'amount'];

  public dataSource = ELEMENT_DATA;
}
