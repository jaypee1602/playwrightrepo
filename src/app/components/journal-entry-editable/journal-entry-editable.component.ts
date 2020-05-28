import {Component, Input, OnInit, EventEmitter, Output} from '@angular/core';
import {MomentDateAdapter} from '@angular/material-moment-adapter';
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE} from '@angular/material';
import {DATE_FORMATS} from '@app/constants';
import {Account, JournalEntry, JournalEntrySourceType} from '@app/core/models';
import {FormGroup} from '@angular/forms';
import {FormService} from '@app/core/services';

@Component({
  selector: 'do-journal-entry-editable',
  templateUrl: './journal-entry-editable.component.html',
  styleUrls: ['./journal-entry-editable.component.scss'],
  providers: [
    {provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE]},
    {provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS},
  ]
})
export class JournalEntryEditableComponent implements OnInit {

  entryFormGroup: FormGroup;

  @Input()
  isLoading = false;

  // TODO: make own subscription to not drill down the propperty from parent components
  @Input()
  accounts: Account[] = [];

  @Input() set journalEntry(journalEntry: JournalEntry) {
    if (journalEntry) {
      this.formService.setAccountingData([journalEntry], this.entryFormGroup);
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

  // temporary solution to preven test errors with numberInput
  // TODO: change the numberInput implementation to fix tests
  @Input()
  isTesting = false;

  @Input()
  partnerId: number = null;

  @Output()
  journalEntryChange = new EventEmitter<JournalEntry>();

  constructor(
    private formService: FormService
  ) {
    this.entryFormGroup = this.formService.getBlankDetailsForm(true);
  }

  ngOnInit() {
  }

  // TODO: check if it's needed
  onDeleteJournalEntry(e) {
    console.log(e);
  }

  onJournalEntryChange() {
    console.log('ururuk');
    const entriesArray = this.extractFormData();
    if (entriesArray.length) {
      this.journalEntryChange.emit(entriesArray[0]);
    }
  }

  private extractFormData() {
    return this.formService.getAccountingData(
      this.entryFormGroup.value,
      this.partnerId,
      this.journalEntrySourceType
    );
  }
}
