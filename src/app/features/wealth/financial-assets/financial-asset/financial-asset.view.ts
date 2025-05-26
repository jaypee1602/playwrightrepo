import { CommonModule } from "@angular/common";
import { Component, Inject, OnDestroy, signal, ViewChild } from "@angular/core";
import { RouterModule } from "@angular/router";
import { booleanParameter } from "@app/features/accounting/account-sheets/utils";
import { FinancialAsset } from "@app/shared/grapql/graphql-types/financial-assets.graphql-type";
import { QueryParameterService } from "@app/shared/services/local/query-parameter-service/query-parameter-service";
import { UntilDestroy, untilDestroyed } from "@ngneat/until-destroy";
import { TranslateModule } from "@ngx-translate/core";
import { TealUIButtonComponent } from "@teal-ui";
import { BehaviorSubject, distinctUntilChanged, firstValueFrom, map, shareReplay, tap } from "rxjs";
import { FinancialAssetFormComponent } from "../financial-asset-form/financial-asset-form.component";
import { FinancialAssetsService } from "../financial-assets.service";
import { FinancialAssetComponent } from "../financial-asset/financial-asset.component";
import { RefObjectService } from "@app/shared/services/local";
import { FinancialAssetUpdateItem } from "../financial-assets.interface";
import { chain } from "lodash";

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
            />
        </ng-container>
        <ng-template #viewMode>
            <do-financial-asset [asset]="asset()" [units]="units$ | async" />
        </ng-template>
    `,
})
export class FinancialAssetModalComponent implements OnDestroy {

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
    documents = signal<any>(null);

    constructor(
        private queryParameter: QueryParameterService<FinancialAssetModalComponentParams>,
        private service: FinancialAssetsService,
        private refObjectService: RefObjectService,
        @Inject('initialData') private initialData: {
            asset: FinancialAsset;
            documents: any[];
            error: Error | undefined;
        },
    ) {
        this.asset.set(this.initialData.asset);
        this.documents.set(this.initialData.documents);
        this.error$.next(this.initialData.error ?? false);
    }

    units$ = this.refObjectService.refObjects$.pipe(
        untilDestroyed(this),
        distinctUntilChanged(),
        map((refObjects) =>
            refObjects.map((refObject) => ({
                value: refObject.id,
                text: refObject.name ?? `${refObject.firstName} ${refObject.lastName}`,
            })),
        ),
    );

    ngOnDestroy(): void {
        this.queryParameter.setParam('edit', false);
    }

    canSubmitChanged(value: boolean) {
        this.canSubmit.next(value);
    }

    edit$ = this.queryParameter.listen('edit').pipe(
        untilDestroyed(this),
        map((value) => booleanParameter(value.edit, false)),
        tap((value) => {
            if (value === false) {
                this.showEdit.next(true);
                this.canSubmit.next(false);
            }
        }),
        shareReplay(1)
    );

    edit() {
        this.queryParameter.setParam('edit', true);
    }

    /**
 * Check if the asset name is valid using backend validation
 * @param name {string} - The name of the asset
 * @returns {Promise<boolean>} - True if the name is valid, false otherwise
 */
    checkAssetName(name: string): Promise<boolean> {
        return firstValueFrom(this.service.checkAssetName(name));
    }

    async submit() {

        debugger;

        this.submitting.set(true);

        const value = this.form.value as FinancialAssetUpdateItem;

        // const documents_upload = value.documents_upload ?? [];
        // const profile_Picture_upload = value.profile_Picture_upload;

        const sanitizedData = chain(value)
            .omit(["id", "type", "documents", "profilePicture", "documents_upload", "profile_Picture_upload"])
            .omitBy((value) => value === null).value();

        debugger;

        const id = await firstValueFrom(this.service.updateItem(sanitizedData))

        debugger;

        if (!id) {
            return false;
        }

        this.submitting.set(false);

        return true;
    }

}
