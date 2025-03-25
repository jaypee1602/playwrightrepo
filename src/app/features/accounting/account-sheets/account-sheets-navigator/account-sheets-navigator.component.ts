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
    accountId: string;

    @Input()
    accountIds: AccountItem[];

    @Output()
    onAccountChanged = new EventEmitter<string>();

    protected get canBackward() {
        return !!this.accountId;
    }

    protected get canForward() {
        return !!this.accountId;
    }

    fastbackward(): void {
        const accountsIds = this.accountIds;
        this.onAccountChanged.emit(accountsIds[0].value);
    }

    backward(): void {
        const accountsIds = this.accountIds;
        const accountId = this.accountId;
        const index = accountsIds.findIndex((item) => item.value === accountId);
        const next = Math.max(index - 1, 0);
        this.onAccountChanged.emit(accountsIds[next].value);
    }

    forward(): void {
        const accountsIds = this.accountIds;
        const accountId = this.accountId;
        const index = accountsIds.findIndex((item) => item.value === accountId);
        const next = Math.min(index + 1, accountsIds.length - 1);
        this.onAccountChanged.emit(accountsIds[next].value);
    }

    fastforward(): void {
        const accountsIds = this.accountIds;
        const next = accountsIds.length - 1;
        this.onAccountChanged.emit(accountsIds[next].value);
    }

}