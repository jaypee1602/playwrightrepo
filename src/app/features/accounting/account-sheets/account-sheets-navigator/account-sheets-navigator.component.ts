import { Component, EventEmitter, Input, Output } from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';
import { AccountItem } from '../account-sheets.interface';

@UntilDestroy()
@Component({
    selector: 'app-account-sheets-navigator',
    templateUrl: './account-sheets-navigator.component.html',
    styleUrls: ['./account-sheets-navigator.component.scss']
})
export class AccountSheetsNavigatorComponent {

    @Input()
    accountNumber: number;

    @Input()
    accountNumbers: AccountItem[];

    @Output()
    onAccountChanged = new EventEmitter<number>();

    protected get canBackward() {
        return !!this.accountNumber;
    }

    protected get canForward() {
        return !!this.accountNumber;
    }

    fastbackward(): void {
        const accountsIds = this.accountNumbers;
        this.onAccountChanged.emit(accountsIds[0].number);
    }

    backward(): void {
        const accountsIds = this.accountNumbers;
        const accountNumber = this.accountNumber;
        const index = accountsIds.findIndex((item) => item.number === accountNumber);
        const next = Math.max(index - 1, 0);
        this.onAccountChanged.emit(accountsIds[next].number);
    }

    forward(): void {
        const accountsIds = this.accountNumbers;
        const accountNumber = this.accountNumber;
        const index = accountsIds.findIndex((item) => item.number === accountNumber);
        const next = Math.min(index + 1, accountsIds.length - 1);
        this.onAccountChanged.emit(accountsIds[next].number);
    }

    fastforward(): void {
        const accountsIds = this.accountNumbers;
        const next = accountsIds.length - 1;
        this.onAccountChanged.emit(accountsIds[next].number);
    }

}