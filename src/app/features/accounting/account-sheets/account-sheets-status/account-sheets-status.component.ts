import { Component, HostBinding, Input } from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
    selector: 'do-account-sheets-status',
    templateUrl: './account-sheets-status.component.html',
    styleUrls: ['./account-sheets-status.component.scss']
})
export class AccountSheetsStatusComponent {

    @Input()
    status: string;

    @HostBinding('class')
    protected get classes() {
        return this.status.toLocaleLowerCase();
    }

}