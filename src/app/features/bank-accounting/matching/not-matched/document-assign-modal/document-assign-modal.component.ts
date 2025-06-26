import { UntilDestroy } from '@ngneat/until-destroy';
import { Component, Inject, OnInit } from '@angular/core';
import { TealUIInputComponent, TealUISelectComponent } from '@teal-ui';
import { PaymentInstance } from '@app/shared/models';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { BehaviorSubject } from 'rxjs';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DocumentAssignType } from '@app/shared/grapql/graphql-types/document-assign.type';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { NgClass } from '@angular/common';
import { InfoUnitService, UtilsService } from '@app/shared/services/local';

@UntilDestroy()
@Component({
  selector: 'do-document-assign-modal',
  templateUrl: './document-assign-modal.component.html',
  styleUrls: ['./document-assign-modal.component.scss'],
  standalone: true,
  imports: [
    TranslateModule,
    TealUISelectComponent,
    ReactiveFormsModule,
    PipesModule,
    NgClass,
    TealUIInputComponent,
  ],
})
export class DocumentAssignModalComponent implements OnInit {
  protected readonly documentAssignType = DocumentAssignType;

  canSubmit = new BehaviorSubject<boolean>(false);

  isContract = false;

  form: FormGroup;

  constructor(
    @Inject('initialData')
    public initialData: {
      paymentInstance: PaymentInstance;
    },
    private fb: FormBuilder,
    protected translateService: TranslateService,
    protected infoUnitService: InfoUnitService,
    private utilsService: UtilsService,
  ) {}
  ngOnInit() {
    this.createForm();
    this.isContract = this.infoUnitService.isCategoryContract(
      this.initialData?.paymentInstance?.document?.category,
    );
  }

  createForm() {
    this.form = this.fb.group({
      assignType: [undefined, Validators.required],
      bookingText: [],
    });

    this.form.valueChanges.subscribe(() => {
      this.canSubmit.next(!this.form.invalid);
    });
  }

  submit() {
    return this.form.value;
  }

  public isNegativeAmount(documentCategory) {
    return this.utilsService.isNegativeAmount(documentCategory);
  }
}
