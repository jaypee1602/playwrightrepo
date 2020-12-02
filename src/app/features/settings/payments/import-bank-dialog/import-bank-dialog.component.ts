import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import {Observable} from 'rxjs';
import {Bank, NodeTypeIds} from '@app/core/models';
import {getBanks, getIsLoadingBanks} from '@app/features/settings/payments';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import * as actions from '@app/features/settings/payments/payments.actions';

@Component({
  selector: 'do-import-bank-dialog',
  templateUrl: './import-bank-dialog.component.html',
  styleUrls: ['./import-bank-dialog.component.scss']
})
export class ImportBankDialogComponent implements OnInit {

  banks$: Observable<Bank[]>;
  isBanksLoading$: Observable<boolean>;
  selectedBankId: number;
  refObjectId: number;
  searchText = '';
  nodeTypeIds = NodeTypeIds;

  @Output() onImportBank = new EventEmitter<any>();

  constructor(private store: Store<State>) {
    this.banks$ = store.select(getBanks);
    this.isBanksLoading$ = store.select(getIsLoadingBanks);
  }

  ngOnInit() {
  }

  handleSearchTextChange(searchText: string) {
    this.searchText = searchText;
    this.store.dispatch(actions.SearchBanks({ searchText }));
  }

  handleBankSelect(bankId: number) {
    this.selectedBankId = bankId;
  }

  onSelectRefObject(refObject) {
    this.refObjectId = refObject.id;
  }

  importBank() {
    this.onImportBank.emit({bankId: this.selectedBankId, refObjectId: this.refObjectId});
  }

}
