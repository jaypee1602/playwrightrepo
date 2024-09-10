import { Component, Inject, OnInit } from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';
import { DATE_FORMATS } from '@app/shared/constants';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { MAT_DIALOG_DATA, MatDialogClose, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { RefObjectGraphqlService } from '@app/shared/services/graphql/ref-object.graphql.service';
import { UpsertOrgUnitSharesParentsInput } from '@app/shared/grapql/graphql-types/ref-object.graphql-type';
import { RefObject } from '@app/shared/models';
import { NotificationService } from '@app/shared/services/local';

@UntilDestroy()
@Component({
  templateUrl: './refObject-distribution.component.html',
  styleUrls: ['./refObject-distribution.component.scss'],
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS },
  ],
  standalone: true,
  imports: [
    MatDialogClose,
    MatDialogTitle,
    MatFormField,
    MatInput,
    MatLabel,
    ReactiveFormsModule,
    SharedModule,
    TranslateModule,
  ],
})
export class RefObjectDistributionComponents implements OnInit {
  amountForm: FormGroup;

  owners: UpsertOrgUnitSharesParentsInput[] = [];

  constructor(
    private refObjectGraphqlService: RefObjectGraphqlService,
    private fb: FormBuilder,
    private notificationService: NotificationService,
    private dialogRef: MatDialogRef<RefObjectDistributionComponents>,
    @Inject(MAT_DIALOG_DATA) public data: { id: string; refObjects: RefObject[] },
  ) {
    this.amountForm = this.fb.group({
      amounts: this.fb.array([]),
    });
  }

  ngOnInit(): void {
    this.refObjectGraphqlService.getOrgUnitSharesByChildId(this.data.id).subscribe((data) => {
      this.owners = data;
      console.warn(this.owners);
      data.forEach((element) => {
        this.amounts.push(this.createAmount(element.share));
      });
    });
  }

  createAmount(share: number): FormGroup {
    return this.fb.group({
      amount: [share],
    });
  }

  get amounts(): FormArray {
    return this.amountForm.get('amounts') as FormArray;
  }

  getRefObjectName(id: string) {
    return this.data.refObjects.find((refObject) => refObject.id === Number(id))?.name;
  }

  splitAmount(): void {
    const total = 100;
    const numControls = this.amounts.length;
    let share: string | number = total / numControls;
    share = share.toString()?.length > 2 ? share.toFixed(2) : Number(share);
    this.amounts.controls.forEach((control) => {
      control.patchValue({ amount: share });
    });
  }

  onSubmit(): void {
    const param = {
      childId: this.data.id.toString(),
      parents: this.amounts.value.map((amount, index) => ({
        parentId: this.owners[index].parentId,
        share: amount.amount,
      })),
    };
    this.refObjectGraphqlService.upsertOrgUnitShare(param).subscribe((res) => {
      this.notificationService.open('views.notifications.unitPage.updateShares');
      this.dialogRef.close();
    });
  }
}
