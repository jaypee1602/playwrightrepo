import { Clipboard } from '@angular/cdk/clipboard';
import { NgClass } from '@angular/common';
import { Component, Inject, signal } from '@angular/core';
import { FormControl, FormGroupDirective, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { AddTrustedSenderSteps, WhitelistEmailErrorCodes } from '@app/shared/models/email-upload.model';
import { EmailUploadGraphqlService } from '@app/shared/services/graphql/email-upload.graphql.service';
import { VCardService } from '@app/shared/services/local/vcard.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { TealUIButtonComponent, TealUISpinnerComponent, ToastNotificationsService } from '@teal-ui';

class EmailErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}

@UntilDestroy()
@Component({
  selector: 'do-add-trusted-sender',
  templateUrl: './add-trusted-sender.component.html',
  styleUrls: ['./add-trusted-sender.component.scss'],
  standalone: true,
  imports: [
    TealUIButtonComponent,
    TranslateModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    TealUISpinnerComponent,
    NgClass,
  ],
})
export class AddTrustedSenderComponent {
  public readonly addTrustedSenderSteps = AddTrustedSenderSteps;

  public activeStep = signal<AddTrustedSenderSteps>(null);

  public workspaceEmail = signal<string>(null);

  private copiedTextSet = new Set<string>();

  public emailFormControl = new FormControl('', [Validators.required, Validators.email]);

  public emailErrorStateMatcher = new EmailErrorStateMatcher();

  constructor(
    @Inject(MAT_DIALOG_DATA) public dialogData: { activeStep: number },
    private dialogRef: MatDialogRef<AddTrustedSenderComponent>,
    private emailUploadGraphqlService: EmailUploadGraphqlService,
    private toastNotificationsService: ToastNotificationsService,
    private clipboard: Clipboard,
    private translateService: TranslateService,
    private vCardService: VCardService,
  ) {
    if (dialogData.activeStep === this.addTrustedSenderSteps.view) {
      this.getWorkspaceEmail();
    }

    this.activeStep.set(dialogData.activeStep);
  }

  public closeModal(): void {
    this.dialogRef.close();
  }

  public createDocumentUploadEmail(): void {
    this.emailUploadGraphqlService
      .createDocumentUploadEmail(this.emailFormControl?.value)
      .pipe(untilDestroyed(this))
      .subscribe({
        next: () => {
          this.processEmailAdditionSuccessResponse();
        },
        error: (err) => {
          const errorMessage = err?.error?.message || err?.message || err.toString();
          this.processEmailAdditionErrorResponse(errorMessage);
        },
      });
  }

  private processEmailAdditionSuccessResponse(): void {
    this.getWorkspaceEmail();
    this.activeStep.set(AddTrustedSenderSteps.download);
    this.toastNotificationsService.addToast({
      type: 'success',
      title: this.translateService.instant('views.emailUpload.successNotifications.created'),
    });
  }

  private processEmailAdditionErrorResponse(errorMessage: string): void {
    if (errorMessage?.includes(WhitelistEmailErrorCodes.UPLOAD_WHITELIST_EMAIL_EXISTS)) {
      this.emailFormControl?.setErrors({ emailExists: true });
      this.emailFormControl?.markAsTouched();
      this.toastNotificationsService.addToast({
        type: 'error',
        title: this.translateService.instant('views.emailUpload.errorMessages.alreadyExists'),
      });
    } else {
      this.toastNotificationsService.addToast({
        type: 'error',
        title: errorMessage,
      });
    }
  }

  private getWorkspaceEmail(): void {
    this.emailUploadGraphqlService
      .getWorkspaceEmail()
      .pipe(untilDestroyed(this))
      .subscribe({
        next: (email: string) => {
          this.workspaceEmail.set(email);
        },
        error: (err) => {
          this.toastNotificationsService.addToast({
            type: 'error',
            title: err,
          });
        },
      });
  }

  public copyWorkspaceEmail(): void {
    if (this.copiedTextSet.has(this.workspaceEmail())) {
      return;
    }

    const success = this.clipboard.copy(this.workspaceEmail());
    if (success) {
      this.copiedTextSet.add(this.workspaceEmail());
      this.toastNotificationsService.addToast({
        type: 'success',
        title: this.translateService.instant('views.emailUpload.successNotifications.copied'),
      });
    }
  }

  public downloadVCard(): void {
    this.vCardService.downloadVCard(this.workspaceEmail());
  }
}
