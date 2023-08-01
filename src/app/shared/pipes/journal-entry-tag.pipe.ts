import { Pipe, PipeTransform } from '@angular/core';
import {
  InformationUnit,
  InfoUnitStatusNumber,
  InfoUnitStatusString,
  JournalEntry,
  JournalEntrySourceType,
  JournalEntryStatus,
} from '@app/shared/models';
import { JournalEntryTag } from '@app/shared/constants';

@Pipe({
  name: 'journalEntryTag',
})
export class JournalEntryTagPipe implements PipeTransform {
  journalEntry: JournalEntry;

  transform(journalEntry: JournalEntry, infoUnits: InformationUnit[]): string {
    this.journalEntry = journalEntry;
    if (!journalEntry) {
      return '';
    }
    if (this.isStatus(JournalEntryStatus.EXPORTED)) {
      return JournalEntryTag.exported;
    }
    if (this.isStatus(JournalEntryStatus.REVIEWED)) {
      return JournalEntryTag.reviewed;
    }
    if (this.isSourceType(JournalEntrySourceType.IMPORT)) {
      return JournalEntryTag.imported;
    }
    if (this.isSourceType(JournalEntrySourceType.UPV)) {
      if (infoUnits && !infoUnits.length) {
        return null;
      }
      const infoUnit = infoUnits.find((item) => item.id === journalEntry.informationUnitId);
      if (InfoUnitStatusNumber[infoUnit?.status] < InfoUnitStatusNumber.PAYMENT_APPROVED) {
        return JournalEntryTag.notApproved;
      }
      if (infoUnit?.status === InfoUnitStatusString.PAYMENT_APPROVED) {
        return JournalEntryTag.approved;
      }
      if (
        InfoUnitStatusNumber[infoUnit?.status] > InfoUnitStatusNumber.PAID &&
        InfoUnitStatusNumber[infoUnit?.status] < InfoUnitStatusNumber.REVIEWED
      ) {
        return JournalEntryTag.toBeReviewed;
      }
    } else {
      return JournalEntryTag.manual;
    }
    return '';
  }

  private isStatus(status: string): boolean {
    return this.journalEntry.status === status;
  }

  private isSourceType(sourceType: string): boolean {
    return this.journalEntry.sourceType === sourceType;
  }
}
