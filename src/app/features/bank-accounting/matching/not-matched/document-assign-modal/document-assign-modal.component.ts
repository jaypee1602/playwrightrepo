import { NgClass } from '@angular/common';
import { Component, Inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DocumentAssignType } from '@app/shared/grapql/graphql-types/document-assign.type';
import { PaymentInstance } from '@app/shared/models';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { InfoUnitService, UtilsService } from '@app/shared/services/local';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { TealUIInputComponent, TealUISelectComponent } from '@teal-ui';
import { BehaviorSubject } from 'rxjs';
import { z } from 'zod';

const schema = z.object({
  assignType: z.string(),
  bookingText: z
    .string()
    .max(60)
    .regex(/^[a-zA-Z0-9ÄÖÜäöüß.,/()&+\-:;'"!?=#%@_ ]*$/)
    .nullable()
    .optional(), // only alphanumeric characters and spaces
});

type FormFields = 'assignType' | 'bookingText';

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

  errors = signal<Partial<Record<FormFields, string | null>>>({});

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

  getError(controlName: string): boolean {
    const errors = this.errors();
    if (!errors) return false;
    return errors[controlName as keyof FormFields];
  }

  validateForm() {
    return schema
      .parseAsync(this.form.value)
      .then(() => [])
      .catch(({ errors }) => errors);
  }

  async checkForm() {
    const dirty = this.form.dirty;
    const errors = await this.validateForm();

    const errorMap = errors.reduce(
      (acc, error) => {
        const field = error.path[0] as keyof FormFields;
        const translationKey =
          error.code === 'custom' ? `form.errors.${error.message}` : `form.errors.${error.code}`;

        acc[field] = this.translateService.instant(translationKey, {
          field,
        });

        return acc;
      },
      {} as Partial<Record<FormFields, string | null>>,
    );

    this.errors.set(errorMap);

    this.canSubmit.next(dirty && errors.length === 0);
  }

  createForm() {
    this.form = this.fb.group({
      assignType: [undefined, Validators.required],
      bookingText: [],
    });

    this.form.valueChanges.subscribe(() => this.checkForm());
  }

  submit() {
    return this.form.value;
  }

  public isNegativeAmount(documentCategory) {
    return this.utilsService.isNegativeAmount(documentCategory);
  }
}
