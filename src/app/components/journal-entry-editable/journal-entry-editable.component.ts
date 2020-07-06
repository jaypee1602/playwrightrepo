import {Component, Input, OnInit, EventEmitter, Output} from '@angular/core';
import {MomentDateAdapter} from '@angular/material-moment-adapter';
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE} from '@angular/material';
import {DATE_FORMATS} from '@app/constants';
import {Account, JournalEntry, JournalEntrySourceType, Partner, CostCenter} from '@app/core/models';
import {FormGroup} from '@angular/forms';
import {FormService, UtilsService} from '@app/core/services';

@Component({
  selector: 'do-journal-entry-editable',
  templateUrl: './journal-entry-editable.component.html',
  providers: [
    {provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE]},
    {provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS},
  ]
})
export class JournalEntryEditableComponent implements OnInit {

  entryFormGroup: FormGroup;
  currentEntry: JournalEntry = null;

  @Input()
  isLoading = false;

  // TODO: make own subscription to not drill down the property from parent components
  @Input()
  accounts: Account[] = [];

  @Input() set journalEntry(journalEntry: JournalEntry) {
    if (journalEntry) {
      this.currentEntry = journalEntry;
      this.formService.setAccountingData([journalEntry], this.entryFormGroup);
    }
  }

  @Input() set preliminaryVatReturnDate(preliminaryVatReturnDate: { day: string; month: string; }) {
    if (this.entryFormGroup) {
      this.entryFormGroup.patchValue({
        accounting: { preliminaryVatReturnDate }
      });
    }
  }

  @Input() set documentDate(documentDate: { day: string; month: string; }) {
    if (this.entryFormGroup) {
      this.entryFormGroup.patchValue({
        accounting: { documentDate }
      });
    }
  }

  @Input()
  disabled: boolean;

  @Input()
  journalEntrySourceType: JournalEntrySourceType = 'UPV';

  @Input()
  scheduled = false;

  @Input()
  defaultCost1: string = null;

  @Input()
  defaultCost2: string = null;

  @Input()
  costCenters1: CostCenter[];

  @Input()
  costCenters2: CostCenter[];

  // temporary solution to prevent test errors with numberInput
  // TODO: change the numberInput implementation to fix tests
  @Input()
  isTesting = false;

  @Input()
  partner: Partner;

  @Input() taxAccounts: Account[];

  @Output()
  journalEntryChange = new EventEmitter<JournalEntry>();

  constructor(
    private formService: FormService,
    private utilsService: UtilsService,
  ) {
    this.entryFormGroup = this.formService.getBlankDetailsForm(true);
  }

  ngOnInit() {
    // to avoid onJournalEntryChange call on init
    setTimeout(() => {
      this.entryFormGroup.valueChanges.subscribe(this.onJournalEntryChange);
    }, 50);
  }

  // TODO: check if it's needed
  onDeleteJournalEntry(e) {
    console.log(e);
  }

  onJournalEntryChange = () => {
    const entry = this.extractFormData();
    if (entry) {
      this.journalEntryChange.emit(entry);
    }
  }

  private extractFormData() {
    const [changed] = this.formService.getAccountingData(
      this.entryFormGroup.value,
      this.partner,
      this.journalEntrySourceType
    );
    const source = this.currentEntry ? this.currentEntry : {};
    return Object.assign({}, source, changed);
  }
}
