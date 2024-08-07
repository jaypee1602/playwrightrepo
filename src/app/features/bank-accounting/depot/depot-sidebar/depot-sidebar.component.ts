import { Component, input, OnInit } from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';

@UntilDestroy()
@Component({
  standalone: true,
  selector: 'do-depot-sidebar',
  imports: [TranslateModule],
  templateUrl: './depot-sidebar.component.html',
  styleUrls: ['./depot-sidebar.component.scss'],
})
export class DepotSidebarComponent implements OnInit {
  isDepot = input.required<boolean>();

  depots = input<
    {
      name: string;
      amount: string;
      per1: string;
      per2: string;
    }[]
  >([
    {
      name: 'DEPOT 1',
      amount: '1000€',
      per1: '2.710,54',
      per2: '+2.56',
    },
    {
      name: 'DEPOT 2',
      amount: '1000€',
      per1: '2.710,54',
      per2: '+2.56',
    },
    {
      name: 'DEPOT 3',
      amount: '1000€',
      per1: '2.710,54',
      per2: '+2.56',
    },
  ]);

  ngOnInit() {}
}
