import { Component, EventEmitter, HostBinding, Input, Output } from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';
import { AccountItem } from '../account-sheets.interface';

@UntilDestroy()
@Component({
    selector: 'app-account-sheets-status',
    templateUrl: './account-sheets-status.component.html',
    styleUrls: ['./account-sheets-status.component.scss']
})
export class AccountSheetsStatusComponent {

    @Input()
    status: string;

    @HostBinding("class")
    protected get classes() {
        return this.status.toLocaleLowerCase();
    }

}