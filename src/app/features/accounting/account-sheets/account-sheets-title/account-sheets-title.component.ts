import { Component, Input } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Observable, map } from 'rxjs';
import { AccountItem } from '../account-sheets.interface';
import { OnInit } from '@angular/core';

@UntilDestroy()
@Component({
    selector: 'app-account-sheets-title',
    templateUrl: './account-sheets-title.component.html',
    styleUrls: ['./account-sheets-title.component.scss']
})
export class AccountSheetsTitleComponent implements OnInit {
    @Input()
    accountItem: Observable<AccountItem>;

    accountNumber$: Observable<string>;
    accountName$: Observable<string>;

    ngOnInit(): void {
        this.accountNumber$ = this.accountItem.pipe(
            untilDestroyed(this),
            map((account) => {
                return account?.number.toString().padStart(4, "0");
            })
        );

        this.accountName$ = this.accountItem.pipe(
            untilDestroyed(this),
            map((account) => {
                return account?.name;
            })
        );
    }
}