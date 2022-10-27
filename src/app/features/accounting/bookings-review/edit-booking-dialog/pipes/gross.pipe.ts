import { Pipe, PipeTransform } from '@angular/core';
import { JournalEntry } from '@app/core/models';

@Pipe({
  name: 'gross',
})
export class GrossPipe implements PipeTransform {
  public transform(journalEntry: JournalEntry): number {
    if (!journalEntry) {
      return null;
    }
    const postions = journalEntry?.creditPositions || journalEntry?.debitPositions;
    return postions?.reduce((acc, postion) => postion.amount + acc, 0);
  }
}
