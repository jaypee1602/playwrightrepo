import {Component, Input, OnInit} from '@angular/core';
import {MatTableDataSource} from '@angular/material';
import {Account} from '@app/core/models';

@Component({
  selector: 'do-positions-grid',
  templateUrl: './positions-grid.component.html',
  styleUrls: ['./positions-grid.component.scss']
})
export class PositionsGridComponent implements OnInit {

  dataSource: any;
  displayedColumns: string[];
  kontoList: Account[] = [];

  @Input() set positions(positions) {
    if (positions) {
      this.displayedColumns = ['amount', 'account'];
      this.dataSource = new MatTableDataSource<any>(positions);
    }
  }

  @Input() set accountsList(list: Account[]) {
    this.kontoList = list;
  }

  @Input() currency: string;

  constructor() { }

  ngOnInit() { }

  getAccountName(id) {
    if (id && this.kontoList.length) {
      const account = this.kontoList.find(item => item.id === id);
      return account && account.name;
    }
  }
}
