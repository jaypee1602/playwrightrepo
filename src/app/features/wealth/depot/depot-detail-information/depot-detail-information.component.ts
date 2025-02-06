import { Component, input } from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';
import { Securities } from '@app/shared/grapql/graphql-types/securities.type';
import { NgClass } from '@angular/common';
import 'chartjs-adapter-moment';
import 'chartjs-adapter-date-fns';
import { TranslateModule } from '@ngx-translate/core';
import { PipesModule } from '@app/shared/pipes/pipes.module';

@UntilDestroy()
@Component({
  standalone: true,
  selector: 'do-depot-detail-information',
  templateUrl: './depot-detail-information.component.html',
  styleUrls: ['./depot-detail-information.component.scss'],
  imports: [TranslateModule, PipesModule, NgClass],
})
export class DepotDetailInformationComponent {
  selectedSecurity = input<Securities>(null);
}
