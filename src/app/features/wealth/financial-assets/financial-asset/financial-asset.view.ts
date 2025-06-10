import { CommonModule } from '@angular/common';
import { Component, Inject, OnDestroy, signal, ViewChild } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { booleanParameter } from '@app/features/accounting/account-sheets/utils';
import { FinancialAsset } from '@app/shared/grapql/graphql-types/financial-assets.graphql-type';
import { Categories } from '@app/shared/models';
import { RefObjectService } from '@app/shared/services/local';
import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { UploadService } from '@app/shared/services/local/upload.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';
import { TealUIModalContentComponent } from '@teal-ui';
import { chain } from 'lodash';
import {
  BehaviorSubject,
  combineLatest,
  distinctUntilChanged,
  firstValueFrom,
  lastValueFrom,
  map,
  shareReplay,
  tap,
} from 'rxjs';
import { FinancialAssetFormComponent } from '../financial-asset-form/financial-asset-form.component';
import { FinancialAssetComponent } from '../financial-asset/financial-asset.component';
import { FinancialAssetUpdateItem } from '../financial-assets.interface';
import { FinancialAssetsService } from '../financial-assets.service';

interface FinancialAssetModalComponentParams {
  edit: boolean;
}

@UntilDestroy()
@Component({
  selector: 'do-financial-assets-modal',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    TranslateModule,
    FinancialAssetFormComponent,
    FinancialAssetComponent,
  ],
  template: `
    <ng-container *ngIf="(edit$ | async) === true; else viewMode">
      <do-financial-assets-form
        #form
        [units]="units$ | async"
        [asset]="asset()"
        [checkAssetName]="checkAssetName.bind(this)"
        [submitting]="submitting()"
        (canSubmit)="canSubmitChanged($event)"
        (archive)="archive()"
      />
    </ng-container>
    <ng-template #viewMode>
      <do-financial-asset [asset]="asset()" [units]="units$ | async" />
    </ng-template>
  `,
})
export class FinancialAssetModalComponent implements OnDestroy, TealUIModalContentComponent {
  @ViewChild('form') form: FinancialAssetFormComponent;

  canSubmit = new BehaviorSubject<boolean | null>(null);
  showEdit = new BehaviorSubject<boolean>(false);

  submitting = signal(false);

  error$ = new BehaviorSubject<Error | false>(false);
  hasError$ = this.error$.pipe(
    untilDestroyed(this),
    map((e) => e !== false),
  );
  errorMessage$ = this.error$.pipe(
    untilDestroyed(this),
    map((e) => {
      if (e === false) {
        return '';
      } else {
        return (e as Error).message ?? 'Error';
      }
    }),
  );

  asset = signal<FinancialAsset>(null);

  constructor(
    private queryParameter: QueryParameterService<FinancialAssetModalComponentParams>,
    private service: FinancialAssetsService,
    private refObjectService: RefObjectService,
    private uploadService: UploadService,
    private router: Router,
    private route: ActivatedRoute,
    @Inject('initialData')
    private initialData: {
      asset: FinancialAsset;
      error: Error | undefined;
    },
  ) {
    this.asset.set(this.initialData.asset);
    this.error$.next(this.initialData.error ?? false);

    // when the modal cannot find showEdit and canSubmit to buttons wont be displayed
    if (this.initialData.asset.archived === true) {
      this.showEdit = undefined;
      this.canSubmit = undefined;
    }
  }

  units$ = this.refObjectService.refObjects$.pipe(
    untilDestroyed(this),
    distinctUntilChanged(),
    map((refObjects) =>
      refObjects.map((refObject) => ({
        value: refObject.id.toString(),
        text: refObject.name ?? `${refObject.firstName} ${refObject.lastName}`,
      })),
    ),
  );

  ngOnDestroy(): void {
    this.queryParameter.setParam('edit', false);
  }

  canSubmitChanged(value: boolean) {
    this.canSubmit?.next(value);
  }

  edit$ = this.queryParameter.listen('edit').pipe(
    untilDestroyed(this),
    map((value) => booleanParameter(value.edit, false)),
    tap((value) => {
      if (value === false) {
        this.showEdit?.next(true);
        this.canSubmit?.next(false);
      }
    }),
    shareReplay(1),
  );

  edit() {
    this.queryParameter.setParam('edit', true);
  }

  stopEdit() {
    this.queryParameter.setParam('edit', false);
  }

  async archive() {
    await lastValueFrom(this.service.archiveItem(this.asset().id));

    const queryParams = {
      ...this.route.snapshot.queryParams,
      edit: undefined,
    };
    this.router.navigate(['/wealth/financial-assets'], { relativeTo: this.route, queryParams });
  }

  /**
   * Check if the asset name is valid using backend validation
   * @param name {string} - The name of the asset
   * @returns {Promise<boolean>} - True if the name is valid, false otherwise
   */
  checkAssetName(name: string): Promise<boolean> {
    // its not necessary to check the name if it is the same as the current asset name
    if (name === this.asset().name) {
      return Promise.resolve(true);
    }

    return firstValueFrom(this.service.checkAssetName(name));
  }

  async submit() {
    this.submitting.set(true);

    const value = this.form.value as FinancialAssetUpdateItem;

    const documents_upload = value.documents_upload ?? [];
    const profile_Picture_upload = value.profile_Picture_upload;

    const sanitizedData = chain(value)
      .omit(['type', 'unitId', 'documents', 'profilePicture', 'documents_upload', 'profile_Picture_upload'])
      .omitBy((value) => value === null)
      .value();

    await firstValueFrom(this.service.updateItem(sanitizedData));

    // Handle documents upload
    if (documents_upload.length > 0) {
      const uploads = this.uploadService.uploadFiles({
        skipRedirect: true,
        files: documents_upload,
        infoUnitCreateDTO: {
          financialAssetId: value.id,
          attachToFinancialAsset: true,
          refObjectId: Number(sanitizedData.unitId),
          category: Categories.IMPORTANT_DOCUMENT,
        },
      });

      const combined = combineLatest(uploads);

      await lastValueFrom(combined);
    }

    if (profile_Picture_upload !== null && profile_Picture_upload !== 'delete') {
      await lastValueFrom(this.service.uploadProfilePicture(value.id, profile_Picture_upload));
    } else if (profile_Picture_upload !== null && profile_Picture_upload === 'delete') {
      await lastValueFrom(this.service.deleteProfilePicture(value.id));
    }

    this.submitting.set(false);

    return true;
  }
}
