import { Component, EventEmitter, Input, Output } from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';
import { AccountItem } from '../account-sheets.interface';

@UntilDestroy()
@Component({
    selector: 'do-account-sheets-navigator',
    templateUrl: './account-sheets-navigator.component.html',
    styleUrls: ['./account-sheets-navigator.component.scss']
})
export class AccountSheetsNavigatorComponent {

    @Input()
    accountNumber: number;

    @Input()
    accountNumbers: AccountItem[];

    @Output()
    accountChanged = new EventEmitter<number>();

    protected get canBackward() {
        return !!this.accountNumber && !this.isFirst;
    }

    protected get canForward() {
        return !!this.accountNumber && !this.isLast;
    }

    fastbackward(): void {
        const accountsIds = this.accountNumbers;
        this.accountChanged.emit(accountsIds[0].number);
    }

    backward(): void {
        const accountsIds = this.accountNumbers;
        const accountNumber = this.accountNumber;
        const index = accountsIds.findIndex((item) => item.number === accountNumber);
        const next = Math.max(index - 1, 0);
        this.accountChanged.emit(accountsIds[next].number);
    }

    forward(): void {
        const accountsIds = this.accountNumbers;
        const accountNumber = this.accountNumber;
        const index = accountsIds.findIndex((item) => item.number === accountNumber);
        const next = Math.min(index + 1, accountsIds.length - 1);
        this.accountChanged.emit(accountsIds[next].number);
    }

    fastforward(): void {
        const accountsIds = this.accountNumbers;
        const next = accountsIds.length - 1;
        this.accountChanged.emit(accountsIds[next].number);
    }

    get isFirst() {
        if (!this.accountNumbers || this.accountNumbers.length === 0) {
            return false;
        }

        return this.accountNumber === this.accountNumbers[0].number;
    }

    get isLast() {
        if (!this.accountNumbers || this.accountNumbers.length === 0) {
            return false;
        }

        return this.accountNumber === this.accountNumbers[this.accountNumbers?.length - 1]?.number;
    }

}