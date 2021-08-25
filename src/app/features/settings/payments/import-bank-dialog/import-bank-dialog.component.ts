import { Component, EventEmitter, Output } from '@angular/core';
import { Observable } from 'rxjs';
import { Bank } from '@app/core/models';
import { getBanks, getIsLoadingBanks } from '@app/features/settings/payments';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import * as actions from '@app/features/settings/payments/payments.actions';

@Component({
  selector: 'do-import-bank-dialog',
  templateUrl: './import-bank-dialog.component.html',
  styleUrls: ['./import-bank-dialog.component.scss'],
})
export class ImportBankDialogComponent {
  banks$: Observable<Bank[]>;

  isBanksLoading$: Observable<boolean>;

  selectedBankId: number;

  searchText = '';

  @Output() importBank = new EventEmitter<{ bankId: number }>();

  constructor(private store: Store<State>) {
    this.banks$ = store.select(getBanks);
    this.isBanksLoading$ = store.select(getIsLoadingBanks);
  }

  handleSearchTextChange(searchText: string): void {
    this.searchText = searchText;
    this.store.dispatch(actions.SearchBanks({ searchText }));
  }

  handleBankSelect(bankId: number): void {
    this.selectedBankId = bankId;
  }

  onImportBank(): void {
    this.importBank.emit({ bankId: this.selectedBankId });
  }
}
