import { UntilDestroy } from '@ngneat/until-destroy';
import { Component, EventEmitter, Inject, OnInit, Output, ViewEncapsulation } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import { NgClass, NgForOf, NgIf } from '@angular/common';
import { PartnerGraphqlService } from '@app/shared/services/graphql';
import { PartnerType } from '@app/shared/grapql/graphql-types';
import { Partner } from '@app/shared/models';
import { PartnerService } from '@app/shared/services/local';

@UntilDestroy()
@Component({
  templateUrl: './create-partner-form.component.html',
  styleUrls: ['./create-partner-form.component.scss'],
  imports: [
    MatDialogTitle,
    TranslateModule,
    FormsModule,
    MatFormField,
    MatInput,
    MatLabel,
    ReactiveFormsModule,
    CdkTextareaAutosize,
    NgClass,
    NgForOf,
    NgIf,
  ],
  standalone: true,
  encapsulation: ViewEncapsulation.None,
})
export class CreatePartnerFormComponent implements OnInit {
  showDetails = false;

  formGroup: FormGroup;

  @Output() createdPartner = new EventEmitter<Partner>();

  constructor(
    @Inject(MAT_DIALOG_DATA)
    public data: {
      isDebtor: boolean;
    },
    private dialogRef: MatDialogRef<CreatePartnerFormComponent>,
    private formBuilder: FormBuilder,
    private partnerService: PartnerService,
    private partnerGraphqlService: PartnerGraphqlService,
  ) {}

  ngOnInit() {
    this.initForm();
  }

  initForm() {
    this.formGroup = this.formBuilder.group({
      company: ['', Validators.required],
      vatId: [''],
      vatId2: [''],
      taxNo: [''],
      name: [''],
      phone1: [''],
      phone2: [''],
      email: ['', Validators.email],
      street: [''],
      zip: [''],
      city: [''],
      notes: [''],
      bankConnections: this.formBuilder.array([this.createBankConnection()]),
    });
  }

  createBankConnection(): FormGroup {
    return this.formBuilder.group({
      iban: [''],
      aliasName: [''],
    });
  }

  // Getter for bankConnections
  get bankConnections(): FormArray {
    return this.formGroup.get('bankConnections') as FormArray;
  }

  // Add a new item to the bankConnections array
  addConnection() {
    this.bankConnections.push(this.createBankConnection());
  }

  // Remove an item from the bankConnection array
  removeConnection(index: number) {
    if (this.bankConnections.length > 1) {
      this.bankConnections.removeAt(index);
    }
  }

  close() {
    this.dialogRef.close();
  }

  submit() {
    this.partnerGraphqlService
      .createPartner({
        type: this.data?.isDebtor ? PartnerType.DEBTOR : PartnerType.CREDITOR,
        ...this.formGroup.value,
      })
      .subscribe((res) => {
        let createPartner: Partner = res.data.createPartner as unknown as Partner;
        createPartner = { ...createPartner, id: Number(createPartner.id) };
        this.partnerService.updatePartnerStore(createPartner);
        this.createdPartner.emit(createPartner);
        this.close();
      });
  }
}
