import { Component, Input, OnInit, EventEmitter, Output } from '@angular/core';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { DATE_FORMATS } from '@app/constants';
import { Account, JournalEntry, JournalEntrySourceType, Partner, CostCenter } from '@app/core/models';
import { FormGroup } from '@angular/forms';
import { FormService } from '@app/core/services';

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
export class JournalEntryEditableComponent implements OnInit {
  entryFormGroup: FormGroup;

  currentEntry: JournalEntry = null;

  @Input()
  isLoading = false;

  // TODO: make own subscription to not drill down the property from parent components
  @Input()
  accounts: Account[] = [];

  @Input() selectedRefObjectId: number;

  @Input() selectedCategoryName: string;

  @Input() isApplicableForReverseCharge: boolean;

  @Input() accountFormName: 'gegenKonto' | 'konto' = 'konto';

  @Input() set journalEntry(journalEntry: JournalEntry) {
    if (journalEntry) {
      this.currentEntry = journalEntry;
      this.formService.setAccountingData([journalEntry], this.entryFormGroup, this.journalEntrySourceType);
    }
  }

  @Input() set preliminaryVatReturnDate(preliminaryVatReturnDate: { year: string; month: string }) {
    if (this.entryFormGroup) {
      this.entryFormGroup.patchValue({
        accounting: { preliminaryVatReturnDate },
      });
    }
  }

  @Input() set documentDate(documentDate: { day: string; month: string }) {
    if (this.entryFormGroup) {
      this.entryFormGroup.patchValue({
        accounting: { documentDate },
      });
    }
  }

  @Input()
  disabled: boolean;

  @Input()
  journalEntrySourceType: JournalEntrySourceType = JournalEntrySourceType.UPV;

  @Input()
  scheduled = false;

  @Input()
  defaultCost1: CostCenter = null;

  @Input()
  defaultCost2: CostCenter = null;

  @Input()
  costCenters1: CostCenter[];

  @Input()
  costCenters2: CostCenter[];

  @Input()
  partner: Partner;

  @Output()
  journalEntryChange = new EventEmitter<JournalEntry>();

  constructor(private formService: FormService) {
    this.entryFormGroup = this.formService.getBlankDetailsForm(JournalEntrySourceType.UPV_SCHEDULED_PAYMENTS);
  }

  ngOnInit(): void {
    // to avoid onJournalEntryChange call on init
    setTimeout(() => {
      this.entryFormGroup.valueChanges.subscribe(this.onJournalEntryChange);
    }, 50);
  }

  onJournalEntryChange = (): void => {
    const entry = this.extractFormData();
    if (entry) {
      this.journalEntryChange.emit(entry);
    }
  };

  private extractFormData() {
    const [changed] = this.formService.getAccountingData(
      this.entryFormGroup.value,
      this.journalEntrySourceType,
      this.selectedRefObjectId,
      this.partner,
      this.accountFormName !== 'konto',
      this.selectedCategoryName,
    );
    const source = this.currentEntry || {};
    return { ...source, ...changed };
  }
}
