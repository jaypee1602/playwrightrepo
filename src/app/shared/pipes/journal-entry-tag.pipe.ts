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
  transform(journalEntry: JournalEntry, infoUnits: InformationUnit[]): string {
    if (!journalEntry) {
      return '';
    }
    if (journalEntry.status === JournalEntryStatus.EXPORTED) {
      return JournalEntryTag.exported;
    }
    if (journalEntry.status === JournalEntryStatus.REVIEWED) {
      return JournalEntryTag.reviewed;
    }
    if (journalEntry.sourceType === JournalEntrySourceType.IMPORT) {
      return JournalEntryTag.imported;
    }
    if (journalEntry.sourceType === JournalEntrySourceType.UPV) {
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
      if (this.checkStatus(InfoUnitStatusNumber[infoUnit?.status])) {
        return JournalEntryTag.toBeReviewed;
      }
    } else {
      return JournalEntryTag.manual;
    }
    return '';
  }

  checkStatus(status): boolean {
    return status > InfoUnitStatusNumber.PAID && status < InfoUnitStatusNumber.REVIEWED;
  }
}
