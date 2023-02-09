import { Component, Input } from '@angular/core';
import { Matching } from '@app/core/models';

@Component({
  selector: 'do-matched-table',
  templateUrl: './matched-table.component.html',
  styleUrls: ['./matched-table.component.scss'],
})
export class MatchedTableComponent {
  @Input() public matchings: Matching[];
}
