import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { routesList, TaskStatus } from '@app/constants';
import { UntilDestroy } from '@ngneat/until-destroy';
import { InfoUnitFacadeService } from '@app/shared/services/info-unit/info-unit-facade.service';

@UntilDestroy()
@Component({
  selector: 'do-bank-account-widget',
  templateUrl: './bank-account-widget.component.html',
  styleUrls: ['./bank-account-widget.component.scss'],
})
export class BankAccountWidgetComponent {
  isLoading$: Observable<boolean>;

  routesList = routesList;

  taskStatus = TaskStatus;

  banks = [
    { name: 'ING DiBA_Konto 1', amount: '2.000.120,01€', display: true },
    { name: 'ING DiBA_Konto 2', amount: '2.000.120,01€', display: true },
    { name: 'ING DiBA_Konto 3', amount: '2.000.120,01€', display: true },
    { name: 'ING DiBA_Konto 4', amount: '2.000.120,01€', display: false },
    { name: 'ING DiBA_Konto 5', amount: '2.000.120,01€', display: false },
    // { name: 'ING DiBA_Konto 6', amount: '2.000.120,01€', display: false },
  ];

  constructor(private infoUnitFacadeService: InfoUnitFacadeService) {
    this.infoUnitFacadeService.loadInfoUnits();
    this.isLoading$ = this.infoUnitFacadeService.getInfoUnitsIsLoading();
  }

  public bankAmountClass(banksCount: any) {
    switch (banksCount) {
      case 1:
        return '';
      case 2:
        return 'two-bank';
      case 3:
        return 'three-bank';
      case 4:
        return 'four-bank';
      default:
        return 'more-bank';
    }
  }

  public nextPage() {
    const displayedBanks = this.banks.filter((item) => item.display);
    const lastDisplayedIndex = this.banks.indexOf(displayedBanks[displayedBanks.length - 1]);
    // eslint-disable-next-line no-param-reassign
    this.banks.forEach((item) => (item.display = false));
    for (let i = 1; i <= 3; i += 1) {
      const nextIndex = lastDisplayedIndex + i;
      if (this.banks[nextIndex]) {
        this.banks[nextIndex].display = true;
      }
    }
  }

  public previousPage() {
    const displayedBanks = this.banks.filter((item) => item.display);
    const firstDisplayedIndex = this.banks.indexOf(displayedBanks[0]);
    // eslint-disable-next-line no-param-reassign
    this.banks.forEach((item) => (item.display = false));
    for (let i = 1; i <= 3; i += 1) {
      const nextIndex = firstDisplayedIndex - i;
      if (this.banks[nextIndex]) {
        this.banks[nextIndex].display = true
      }
      console.warn(firstDisplayedIndex);
    }
  }
}
