import { NgClass, NgStyle } from '@angular/common';
import { Component, effect, input } from '@angular/core';
import { BpaAccountDetails, BpaCategory, BpaCategoryTypes, BpaMonths } from '@app/shared/models/bpa.model';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'do-bpa-grid',
  templateUrl: './bpa-grid.component.html',
  styleUrls: ['./bpa-grid.component.scss'],
  standalone: true,
  imports: [TranslateModule, PipesModule, NgStyle, NgClass],
})
export class BpaGridComponent {
  bpaData = input<BpaMonths[]>([]);

  public bpaCategoryTypes = BpaCategoryTypes;

  public localBpaData: BpaMonths[] = [];

  public namesColumn: Partial<BpaCategory>[] = [];

  public sumColumn: Partial<BpaCategory>[] = [];

  constructor(private transalteService: TranslateService) {
    this.watchSignalInputChanges();
  }

  private watchSignalInputChanges(): void {
    effect(() => {
      this.localBpaData = this.bpaData();
      this.generateNamingColumn();
      this.generateSumColumn();
    });
  }

  public isValidNumber(num: any): boolean {
    return !isNaN(num);
  }

  getYearAndMonth(data): string {
    return `${data?.year}-${data?.month}`;
  }

  generateNamingColumn(): void {
    this.namesColumn = this.localBpaData[0]?.categories.map((bpaCategory) => {
      return {
        name: this.transalteService.instant(`bpa.${bpaCategory.name}`),
        rowId: bpaCategory.rowId,
        accountDetails: [],
        allAccounts: [],
        type: bpaCategory.type,
      };
    });

    this.localBpaData?.forEach((bpaMonth) => {
      bpaMonth.categories?.forEach((bpaCategory, index) => {
        if (bpaCategory.accountDetails?.length) {
          this.namesColumn[index].allAccounts.push(...bpaCategory.accountDetails);
        }
        // eslint-disable-next-line no-param-reassign
        bpaCategory.allAccounts = this.namesColumn[index].allAccounts;
      });
    });
  }

  findAccountInformation(categoryData, accountInfo) {
    const findItem = categoryData?.accountDetails?.find((acc) => acc.account === accountInfo?.account);
    return findItem?.amount ?? 0;
  }

  generateSumColumn(): void {
    this.sumColumn = [];
    this.localBpaData?.forEach((bpaMonth) => {
      let counter = 0;
      bpaMonth.categories.forEach((bpaCategory) => {
        if (bpaCategory.type === this.bpaCategoryTypes.CATEGORY) {
          this.sumColumn[counter] = { ...this.sumColumn[counter], amount: null };
        } else {
          this.sumColumn[counter] = {
            amount: this.sumColumn[counter]?.amount
              ? Number(this.sumColumn[counter]?.amount) + bpaCategory.amount
              : bpaCategory.amount,
          };
          this.sumColumn[counter].amount = Number(this.sumColumn[counter]?.amount?.toFixed(2));
        }

        let innerCounter = 0;
        bpaCategory.allAccounts.forEach((accountsInfo) => {
          if (!this.sumColumn[counter]?.allSumAccounts) {
            this.sumColumn[counter].allSumAccounts = [];
          }

          this.sumColumn[counter].allSumAccounts[innerCounter] = this.sumColumn[counter].allSumAccounts[
            innerCounter
          ]
            ? this.sumColumn[counter].allSumAccounts[innerCounter] + accountsInfo.amount
            : accountsInfo.amount;

          this.sumColumn[counter].allSumAccounts[innerCounter] =
            +this.sumColumn[counter].allSumAccounts[innerCounter].toFixed(2);

          innerCounter += 1;
        });
        counter += 1;
      });
    });
  }

  makeUniqueSubAccounts(allAccounts: BpaAccountDetails[]) {
    return [...new Map(allAccounts.map((item) => [item.account, item])).values()];
  }

  sumUpSubAccounts(allAccounts: BpaAccountDetails[], namesCol) {
    return allAccounts.reduce((acc, curr) => acc + curr.amount, 0);
  }
}
