import { AfterViewInit, Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { CURRENCY_LIST, DATE_FORMATS } from '@app/shared/constants';
import { ReactiveFormComponent } from '@app/shared/abstracts/reactive-form.component';
import { EditBookingDialogData } from '@app/shared/models';

@Component({
  selector: 'do-booking-information',
  templateUrl: './booking-information.component.html',
  styleUrls: ['./booking-information.component.scss'],
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS },
  ],
})
export class BookingInformationComponent extends ReactiveFormComponent implements AfterViewInit, OnChanges {
  public currencyList = CURRENCY_LIST;

  public isEditBookingInformation: boolean;

  @Input() public editBookingDialogData: EditBookingDialogData;

  @Input() public isEditJornalEntries: boolean;

  // eslint-disable-next-line @typescript-eslint/no-useless-constructor
  constructor(formBuilder: FormBuilder) {
    super(formBuilder);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes.editBookingDialogData && changes.editBookingDialogData.currentValue) {
      this.isEditBookingInformation = false;
      this.setBookingInformationFormValue(this.form);
    }
  }

  public onFormSubmit(): void {}

  public ngAfterViewInit(): void {
    this.isEditBookingInformation = false;
    this.setBookingInformationFormValue(this.form);
  }

  private setBookingInformationFormValue(form: FormGroup): void {
    const { informationUnit, journalEntry, paymentInstances } = this.editBookingDialogData;
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    informationUnit
      ? form.patchValue({
          currency: paymentInstances[0]?.journalEntries[0]?.currency,
          invoiceNumber: informationUnit?.invoiceNumber,
          documentDate: informationUnit?.accounting?.documentDate,
        })
      : form.patchValue({ currency: journalEntry?.currency });
  }
}
