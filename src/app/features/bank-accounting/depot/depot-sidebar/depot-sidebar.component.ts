import { Component, input, OnInit } from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import currency from 'currency.js';
import { BankAccountsType } from '@app/shared/grapql/graphql-types/bank.type';
import { Securities } from '@app/shared/grapql/graphql-types/securities.type';
import { TruncatePipe } from '@app/shared/pipes/truncate.pipe';
import { NgClass } from '@angular/common';

@UntilDestroy()
@Component({
  standalone: true,
  selector: 'do-depot-sidebar',
  imports: [TranslateModule, PipesModule, TruncatePipe, NgClass],
  templateUrl: './depot-sidebar.component.html',
  styleUrls: ['./depot-sidebar.component.scss'],
})
export class DepotSidebarComponent implements OnInit {
  isDepot = input.required<boolean>();

  depots = input<BankAccountsType[]>([]);

  securities = input<Securities[]>([]);

  ngOnInit() {}
}
