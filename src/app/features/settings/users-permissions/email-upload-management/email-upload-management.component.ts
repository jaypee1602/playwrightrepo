import { DatePipe } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { JournalEntryOrderBy } from '@app/features/accounting/account-sheets/account-sheets.interface';
import { PageInfo, PageType } from '@app/shared/grapql/graphql-types';
import {
  DocumentUploadEmail,
  EMAIL_UPLOAD_DEFAULT_PAGE_SIZE,
  EmailPageSortProperties,
} from '@app/shared/grapql/graphql-types/email-upload.type';
import { PageContext, PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';
import { AddTrustedSenderSteps } from '@app/shared/models/email-upload.model';
import { EmailUploadGraphqlService } from '@app/shared/services/graphql/email-upload.graphql.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import {
  PageChangedEvent,
  TealUIButtonComponent,
  TealUIButtonGroupComponent,
  TealUICursorPaginatorComponent,
  TealUIEmptyComponent,
  TealUIErrorComponent,
  TealUILimitSelectComponent,
  TealUIModalService,
  TealUISort,
  TealUISortComponent,
  TealUISpinnerComponent,
  ToastNotificationsService,
} from '@teal-ui';
import { AddTrustedSenderComponent } from './add-trusted-sender/add-trusted-sender.component';
import { RemoveEmailConfirmationComponent } from './remove-email-confirmation/remove-email-confirmation.component';

@UntilDestroy()
@Component({
  selector: 'do-email-upload-management',
  templateUrl: './email-upload-management.component.html',
  styleUrls: ['./email-upload-management.component.scss'],
  standalone: true,
  imports: [
    TealUIButtonComponent,
    TranslateModule,
    MatTableModule,
    TealUICursorPaginatorComponent,
    TealUIEmptyComponent,
    TealUIButtonGroupComponent,
    TealUIErrorComponent,
    TealUISpinnerComponent,
    TealUILimitSelectComponent,
    TealUISortComponent,
    DatePipe,
  ],
})
export class EmailUploadManagementComponent implements OnInit {
  public readonly limitSelectTranslate = signal((limit: number) => {
    return this.translateService.instant('paginator.itemsPerPage', { limit });
  });

  public readonly emailPageSortProperties = EmailPageSortProperties;

  private activatedRoute = inject(ActivatedRoute);

  private queryParamsSignal = toSignal(this.activatedRoute.queryParamMap);

  public pageSize = computed(() => {
    const params = this.queryParamsSignal();
    return +params?.get('pageSize') || EMAIL_UPLOAD_DEFAULT_PAGE_SIZE;
  });

  public cursor = computed(() => {
    const params = this.queryParamsSignal();
    return params?.get('cursor') || null;
  });

  public pageType = computed(() => {
    const params = this.queryParamsSignal();
    return (params?.get('pageType') as PageType) || PageType.Next;
  });

  public orderBy = computed(() => {
    const params = this.queryParamsSignal();
    return params?.get('orderBy') || this.emailPageSortProperties.DATE;
  });

  public sortDirection = computed(() => {
    const params = this.queryParamsSignal();
    return (params?.get('sortDirection') as PageOrder) || PageOrder.Ascending;
  });

  public displayedColumns: string[] = ['email', 'date', 'actions'];

  public dataSource = signal<DocumentUploadEmail[]>([]);

  public isLoading = signal<boolean>(true);

  public pageInfo = signal<PageInfo>(null);

  public sortedDirection = signal<TealUISort>(TealUISort.Ascending);

  constructor(
    private matDialog: MatDialog,
    private emailUploadGraphqlService: EmailUploadGraphqlService,
    private toastNotificationsService: ToastNotificationsService,
    private router: Router,
    private translateService: TranslateService,
    private modalService: TealUIModalService,
  ) {}

  ngOnInit(): void {
    this.activatedRoute.queryParamMap.pipe(untilDestroyed(this)).subscribe(() => {
      this.getEmails();
    });
  }

  private getPageContext(): PageContext {
    return {
      pageSize: this.pageSize(),
      cursor: this.cursor(),
      pageType: this.pageType(),
      pageOrder: this.sortDirection(),
    };
  }

  private getEmails(): void {
    this.isLoading.set(true);
    this.emailUploadGraphqlService
      .getDocumentUploadEmails(this.getPageContext(), this.orderBy())
      .pipe(untilDestroyed(this))
      .subscribe({
        next: (emailsResult: { data: DocumentUploadEmail[]; pageInfo: PageInfo }) => {
          this.pageInfo.set(emailsResult?.pageInfo);
          this.dataSource.set(emailsResult?.data || []);
          this.isLoading.set(false);

          if (emailsResult?.data?.length === 0 && this.cursor()) {
            this.router.navigate([], { queryParams: {} });
          }
        },
        error: (err) => {
          this.toastNotificationsService.addToast({
            type: 'error',
            title: err,
          });
          this.isLoading.set(false);
        },
      });
  }

  public openRemoveConfirmation(email: string): void {
    this.modalService
      .open(RemoveEmailConfirmationComponent, {
        title: this.translateService.instant('views.emailUpload.deleteEmailTitle'),
        closeLabel: this.translateService.instant('actions.cancel'),
        submitLabel: this.translateService.instant('actions.remove'),
        description: this.translateService.instant('views.emailUpload.deleteEmailDescription'),
        size: 'md',
        disableClose: false,
        color: 'danger',
      })
      .then((submitted: boolean) => {
        if (submitted) {
          this.deleteDocumentUploadEmail(email);
        }
      });
  }

  public openEmailUpload(): void {
    this.matDialog.open(AddTrustedSenderComponent, {
      data: {
        activeStep: AddTrustedSenderSteps.upload,
      },
    });
  }

  public openEmailView(): void {
    this.matDialog.open(AddTrustedSenderComponent, {
      data: {
        activeStep: AddTrustedSenderSteps.view,
      },
    });
  }

  private deleteDocumentUploadEmail(email: string): void {
    this.emailUploadGraphqlService.deleteDocumentUploadEmail(email).subscribe({
      next: () => {
        this.toastNotificationsService.addToast({
          type: 'success',
          title: this.translateService.instant('views.emailUpload.successNotifications.removed'),
        });
      },
      error: (err) => {
        this.toastNotificationsService.addToast({
          type: 'error',
          title: err,
        });
      },
    });
  }

  public handlePageChanged(e: PageChangedEvent): void {
    this.router.navigate([], {
      queryParamsHandling: 'merge',
      queryParams: {
        cursor: e.cursor,
        pageType: e.pageType,
      },
    });
  }

  public handlePageSizeChange(pageSize: number): void {
    this.router.navigate([], { queryParams: { pageSize, cursor: null }, queryParamsHandling: 'merge' });
  }

  public setOrderBy(value: JournalEntryOrderBy, direction: TealUISort): void {
    this.router.navigate([], {
      queryParams: {
        orderBy: value,
        sortDirection: direction === TealUISort.Ascending ? PageOrder.Ascending : PageOrder.Descending,
        cursor: null,
      },
      queryParamsHandling: 'merge',
    });
  }
}
