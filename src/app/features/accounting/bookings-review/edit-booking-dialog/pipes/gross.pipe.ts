import { Pipe, PipeTransform } from '@angular/core';
import { JournalEntry } from '@app/shared/models';

@Pipe({
  name: 'gross',
})
export class GrossPipe implements PipeTransform {
  public transform(journalEntry: JournalEntry): number {
    if (!journalEntry) {
      return null;
    }
    const positions = journalEntry?.creditPositions || journalEntry?.debitPositions;
    return positions?.reduce((acc, postion) => postion.amount + acc, 0);
  }
}
