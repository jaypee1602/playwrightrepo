import { Pipe, PipeTransform } from '@angular/core';
import { JournalEntry } from '@app/core/models';
import { FormService } from '@app/core/services';

@Pipe({
  name: 'journalEntryTaxAccount',
})
export class JournalEntryTaxAccountPipe implements PipeTransform {
  constructor(private formService: FormService) {}

  public transform(journalEntrie: JournalEntry): string | number {
    if (!journalEntrie) {
      return null;
    }
    return this.formService.getTaxBookingAccountGroupIdByJournalEntry(journalEntrie);
  }
}
