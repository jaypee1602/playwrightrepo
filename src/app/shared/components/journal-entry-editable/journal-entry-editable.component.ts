import {
  Component,
  Input,
  OnInit,
  AfterViewChecked,
  EventEmitter,
  Output,
  ChangeDetectorRef,
} from '@angular/core';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { DATE_FORMATS } from '@app/shared/constants';
import {
  Account,
  JournalEntry,
  JournalEntrySourceType,
  Partner,
  CostCenter,
  JournalEntryAccounting,
  InfoUnitStatusString,
} from '@app/shared/models';
import { FormGroup } from '@angular/forms';
import { FormService, InfoUnitService } from '@app/shared/services/local';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-journal-entry-editable',
  templateUrl: './journal-entry-editable.component.html',
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS },
  ],
})
export class JournalEntryEditableComponent implements OnInit, AfterViewChecked {
  entryFormGroup: FormGroup;

  journalEntries: JournalEntry[] = [];

  infoUnitStatusString = InfoUnitStatusString;

  @Input() isLoading = false;

  @Input() accounts: Account[] = [];

  @Input() selectedRefObjectId: number;

  @Input() selectedCategoryName: string;

  @Input() isApplicableForReverseCharge: boolean;

  @Input() accountFormName: 'gegenKonto' | 'konto' = 'konto';

  @Input() disabled: boolean;

  @Input() journalEntrySourceType: JournalEntrySourceType = JournalEntrySourceType.UPV;

  @Input() defaultCost1Id: number = null;

  @Input() defaultCost2Id: number = null;

  @Input() costCenters1: CostCenter[] = [];

  @Input() costCenters2: CostCenter[] = [];

  @Input() partner: Partner | Partial<Partner> = {};

  @Input() accountingData: JournalEntryAccounting;

  @Input() set journalEntry(journalEntries: JournalEntry[]) {
    if (journalEntries) {
      this.journalEntries = journalEntries;
      this.formService.setAccountingData(journalEntries, this.entryFormGroup, this.journalEntrySourceType);
    }
  }

  @Input() set preliminaryVatReturnDate(preliminaryVatReturnDate: { year: string; month: string }) {
    if (this.entryFormGroup && preliminaryVatReturnDate) {
      this.entryFormGroup.patchValue({
        accounting: { preliminaryVatReturnDate },
      });
    }
  }

  @Input() set documentDate(documentDate: Date | string) {
    if (this.entryFormGroup && documentDate) {
      this.entryFormGroup.patchValue({
        accounting: { documentDate },
      });
    }
  }

  @Output() journalEntryChange = new EventEmitter<JournalEntry[]>();

  @Output() updateScheduledPaymentInstances = new EventEmitter<FormGroup>();

  constructor(
    private formService: FormService,
    private infoUnitService: InfoUnitService,
    private cdr: ChangeDetectorRef,
  ) {
    this.entryFormGroup = this.formService.getBlankDetailsForm(JournalEntrySourceType.UPV);
  }

  ngOnInit(): void {
    this.entryFormGroup.valueChanges.pipe(untilDestroyed(this)).subscribe(this.onJournalEntryChange);
  }

  ngAfterViewChecked(): void {
    this.cdr.detectChanges();
  }

  onJournalEntryChange = (): void => {
    const entries = this.extractFormData();
    if (entries) {
      this.journalEntryChange.emit(entries);
    }
  };

  onDeleteJournalEntry(entryId: number): void {
    this.infoUnitService.deleteJournalEntries([entryId]);
  }

  private extractFormData() {
    const edited = this.formService.getAccountingData(
      this.entryFormGroup.value,
      this.journalEntrySourceType,
      this.selectedRefObjectId,
      this.partner,
      this.accountFormName !== 'konto',
      this.selectedCategoryName,
    );
    return this.entryFormGroup.dirty ? edited : null;
  }
}
