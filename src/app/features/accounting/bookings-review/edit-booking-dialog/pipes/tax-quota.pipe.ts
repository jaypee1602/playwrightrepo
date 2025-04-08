import { Pipe, PipeTransform } from '@angular/core';
import { TAX_TYPES } from '@app/shared/constants';
import { JournalEntry } from '@app/shared/models';

@Pipe({
  name: 'taxQuota',
  standalone: true,
})
export class TaxQuotaPipe implements PipeTransform {
  public transform(journalEntry: JournalEntry): string {
    if (!journalEntry) {
      return '-';
    }

    const taxType = TAX_TYPES.find((item) => item.id === journalEntry.vatType);

    if (taxType?.label === 'eigene' && typeof journalEntry?.taxDeductionQuota === 'number') {
      return `${(journalEntry.taxDeductionQuota * 100).toFixed(2)}%`;
    }

    return taxType?.label || '-';
  }
}
