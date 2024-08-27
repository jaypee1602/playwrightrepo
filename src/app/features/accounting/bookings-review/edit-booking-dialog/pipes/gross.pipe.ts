import { Pipe, PipeTransform } from '@angular/core';
import { REVERSE_CHARGE_TAX_ACCOUNT_GROUPS } from '@app/shared/constants';
import { JournalEntry } from '@app/shared/models';

@Pipe({
  name: 'gross',
})
export class GrossPipe implements PipeTransform {
  public transform(journalEntry: JournalEntry): number {
    if (!journalEntry) {
      return null;
    }

    if (this.taxTypeIsReverseCharge(journalEntry.taxType)) {
      return journalEntry?.totalDueAmount ?? journalEntry?.netAmount;
    }

    const positions = journalEntry?.creditPositions || journalEntry?.debitPositions;
    return positions?.reduce((acc, postion) => postion.amount + acc, 0);
  }

  private taxTypeIsReverseCharge(taxAccountType: string): boolean {
    return REVERSE_CHARGE_TAX_ACCOUNT_GROUPS.some((taxGroup) => taxAccountType === taxGroup.id);
  }
}
