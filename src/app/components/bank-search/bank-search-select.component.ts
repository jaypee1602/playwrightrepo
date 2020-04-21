import {Component, Input, Output, OnInit, ViewChild, EventEmitter} from '@angular/core';
import {GenericTypeAheadSelectComponent} from '../type-ahead-select/type-ahead-select.component';
import { Bank } from '@app/core/models';

@Component({
  selector: 'do-bank-search-select',
  templateUrl: './bank-search-select.component.html',
  styleUrls: ['./bank-search-select.component.scss']
})
export class BankSearchSelectComponent implements OnInit {

  options = [
    {name: 'name', isNumber: false},
    {name: 'blz', isNumber: true},
    {name: 'city', isNumber: false}
  ];

  @ViewChild('genericTypeahead', { static: true }) select: GenericTypeAheadSelectComponent<Bank>;

  @Input() isLoading: boolean;
  @Input() label: string;
  @Input() banks: Bank[];

  @Output() bankSelect = new EventEmitter<number>();
  @Output() searchTextChange = new EventEmitter<string>();


  constructor() { }

  ngOnInit() {
  }

  displayFn(item: Bank): string {
    return item ? `${item.name}, ${item.blz}${item.city ? `, ${item.city}` : ''}` : null;
  }

  handleBankSelect(item: Bank) {
    if (item) {
      this.bankSelect.emit(item.id);
    }
  }

  handleSearchTextChange(searchText: string) {
    this.searchTextChange.emit(searchText);
  }

}
