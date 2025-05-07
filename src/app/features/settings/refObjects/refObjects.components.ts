import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';
import { DATE_FORMATS } from '@app/shared/constants';
import { NodeTypeIds, RefObject, RefObjectsChart, State, User, UserRights } from '@app/shared/models';
import { ConfirmDialogService, RefObjectService, UserService } from '@app/shared/services/local';
import { getMyUserRights, MyUserRightsLoad } from '@app/store/my-user';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
import Debounce from 'debounce-decorator';
import isEqual from 'lodash/isEqual';
import { BehaviorSubject, Observable } from 'rxjs';
import { delay, distinctUntilChanged, tap } from 'rxjs/operators';
import { RefObjectDistributionComponent } from './refObject-distribution/ref-object-distribution.component';

@UntilDestroy()
@Component({
  selector: 'do-ref-objects',
  templateUrl: './refObjects.component.html',
  styleUrls: ['./refObjects.component.scss'],
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS },
  ],
})
export class RefObjectsComponent implements OnInit {
  isLoading$: Observable<boolean>;

  chartData: RefObjectsChart;

  formGroup: FormGroup;

  nodeTypeIds = NodeTypeIds;

  // i have no idea which type to use here
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  initForm$ = new BehaviorSubject<any>({});

  isAction = false;

  isAddBtnDisabled = false;

  refObjectTypes = [
    {
      label: this.translateService.instant('views.refObject.enterprise'),
      id: NodeTypeIds.RefEnterprise,
    },
    {
      label: this.translateService.instant('views.refObject.person'),
      id: NodeTypeIds.RefPerson,
    },
    {
      label: this.translateService.instant('views.refObject.estate'),
      id: NodeTypeIds.RefEstate,
    },
  ];

  refObjects: RefObject[];

  refObjectsForSave: RefObject[] = [];

  myUser: User;

  userRights: UserRights;

  constructor(
    private store: Store<State>,
    private confirmDialogService: ConfirmDialogService,
    private fb: FormBuilder,
    private refObjectService: RefObjectService,
    private translateService: TranslateService,
    private readonly userService: UserService,
    private dialog: MatDialog,
    private datePipe: DatePipe,
  ) {
    this.formGroup = this.fb.group({
      refObjects: this.fb.array([]),
    });

    this.isLoading$ = this.refObjectService.isLoading$;
    this.userService.myUser$.pipe(untilDestroyed(this)).subscribe((user) => {
      this.myUser = user;
    });

    this.store
      .select(getMyUserRights)
      .pipe(untilDestroyed(this))
      .subscribe((userRights) => {
        this.userRights = userRights;
      });

    // compare with distinctUntilChanged to avoid multiple calls (because of bookingAccounts adding to refObjects)
    this.refObjectService.refObjects$
      .pipe(
        untilDestroyed(this),
        distinctUntilChanged(this.compareChanges),
        tap((refObjects) => {
          this.refObjects = refObjects;
          this.showGraph();
          this.setRefObjects(this.refObjects);
        }),
        delay(500),
      )
      .subscribe((refObjects) => {
        this.getPermissions(refObjects);
      });
  }

  ngOnInit(): void {
    this.refObjectService.load();
    this.formGroup.valueChanges.pipe(untilDestroyed(this)).subscribe(() => {
      if (this.formGroup.dirty) {
        this.getFormsDiff(this.formGroup.getRawValue());
      }
    });
  }

  get refObjectsFormArray(): FormArray {
    return this.formGroup.get('refObjects') as FormArray;
  }

  getRefObjectFormGroup(index: number): FormGroup {
    return this.refObjectsFormArray.controls[index] as FormGroup;
  }

  compareChanges(prev: RefObject[], curr: RefObject[]): boolean {
    // compare for changes only fields which we can change on current page
    const newPrev = prev.map((item) => ({
      firstName: item.firstName,
      lastName: item.lastName,
      name: item.name,
      parentIds: item.parentIds,
      childrenIds: item.childrenIds,
      consultantNumber: item.consultantNumber,
      clientNumber: item.clientNumber,
      inputTaxDeductionQuotas: item.inputTaxDeductionQuotas,
      bookingIds: item.bookingIds,
      accountingBeginsAtDate: item.accountingBeginsAtDate,
    }));
    const currNew = curr.map((item) => ({
      firstName: item.firstName,
      lastName: item.lastName,
      name: item.name,
      parentIds: item.parentIds,
      childrenIds: item.childrenIds,
      consultantNumber: item.consultantNumber,
      clientNumber: item.clientNumber,
      inputTaxDeductionQuotas: item.inputTaxDeductionQuotas,
      bookingIds: item.bookingIds,
      accountingBeginsAtDate: item.accountingBeginsAtDate,
    }));
    return isEqual(newPrev, currNew);
  }

  @Debounce(5)
  private getFormsDiff(value): void {
    const currFormRefObjects = value.refObjects || [];
    const initFormRefObjects = this.initForm$.getValue()?.refObjects?.length
      ? this.initForm$.getValue().refObjects
      : [];

    this.refObjectsForSave = currFormRefObjects.filter((item, index) => {
      const currRefObject = {
        ...item,
        accountingBeginsAtDate: this.refObjectService.stringifyDate(item.accountingBeginsAtDate),
      };
      let initRefObject = {};
      if (initFormRefObjects[index]) {
        initRefObject = {
          ...initFormRefObjects[index],
          accountingBeginsAtDate: this.refObjectService.stringifyDate(
            initFormRefObjects[index].accountingBeginsAtDate,
          ),
        };
      }
      return !isEqual(currRefObject, initRefObject);
    });
  }

  get refObjectFormItem(): FormGroup {
    return this.fb.group({
      id: [null],
      nodeType: [null, Validators.required],
      firstName: [null],
      lastName: [null],
      name: [null, Validators.required],
      consultantNumber: [null, [Validators.min(1), Validators.pattern('^(0|[1-9][0-9]*)$')]],
      clientNumber: [null, [Validators.min(1), Validators.pattern('^(0|[1-9][0-9]*)$')]],
      parentIds: [[]],
      childrenIds: [[]],
      bookingIds: [[]],
      inputTaxDeductionQuotas: [{}],
      accountingBeginsAtDate: [null],
    });
  }

  getInitRefObjectsList(id: number): RefObject[] {
    return this.refObjects?.filter(
      (refObject) => refObject.id !== id && refObject.nodeType !== NodeTypeIds.RefEstate,
    );
  }

  addRefObjectFormItem(): void {
    this.isAddBtnDisabled = true;
    this.refObjectsFormArray.push(this.refObjectFormItem);
  }

  selectRefObjectType(nodeType: string, index: number): void {
    this.setValidators(nodeType, index);
  }

  setRefObjects(refObjects: RefObject[]): void {
    this.refObjectsFormArray.controls = [];
    if (!refObjects?.length) {
      return;
    }
    this.formGroup.markAsPristine();
    refObjects.forEach((item, index) => {
      this.refObjectsFormArray.push(this.refObjectFormItem);
      this.setValidators(item.nodeType, index);
      this.refObjectsFormArray.at(index).patchValue({
        id: item.id,
        nodeType: item.nodeType,
        // clear parentIds array when refObject has only refRoot parent
        parentIds: item.parentIds.length === 1 && item.parentIds[0] === 1 ? [] : item.parentIds,
        childrenIds: item.childrenIds,
        firstName: item.firstName,
        lastName: item.lastName,
        name: item.name,
        bookingIds: item.bookingIds,
        consultantNumber: item.consultantNumber,
        clientNumber: item.clientNumber,
        inputTaxDeductionQuotas: item.inputTaxDeductionQuotas,
        accountingBeginsAtDate: item.accountingBeginsAtDate,
      });
      this.getRefObjectFormGroup(index).controls.nodeType.disable();
    });
    this.initForm$.next(this.formGroup.getRawValue());
  }

  setValidators(nodeType: string, index: number): void {
    if (nodeType === NodeTypeIds.RefPerson) {
      this.getRefObjectFormGroup(index).controls.firstName.setValidators([Validators.required]);
      this.getRefObjectFormGroup(index).controls.lastName.setValidators([Validators.required]);
      this.getRefObjectFormGroup(index).controls.name.clearValidators();
    } else {
      this.getRefObjectFormGroup(index).controls.firstName.clearValidators();
      this.getRefObjectFormGroup(index).controls.lastName.clearValidators();
      this.getRefObjectFormGroup(index).controls.name.setValidators([Validators.required]);
    }
    this.getRefObjectFormGroup(index).controls.firstName.updateValueAndValidity();
    this.getRefObjectFormGroup(index).controls.lastName.updateValueAndValidity();
    this.getRefObjectFormGroup(index).controls.name.updateValueAndValidity();
  }

  private getDateFormattedRefObjects(): RefObject[] {
    return this.refObjectsForSave.map(({ accountingBeginsAtDate, ...rest }) => ({
      ...rest,
      accountingBeginsAtDate: accountingBeginsAtDate
        ? this.datePipe.transform(new Date(accountingBeginsAtDate), 'yyyy-MM-dd')
        : null,
    }));
  }

  saveRefObjects(): void {
    this.isAction = true;
    // delete 'bookingIds' property to avoid api error 'Invalid request body. Either empty or erroneous json.'
    this.refObjectsForSave = this.refObjectsForSave.map((item) => {
      const newItem = { ...item };
      delete newItem.bookingIds;
      return newItem;
    });

    const formatRefObjects = this.getDateFormattedRefObjects();

    this.refObjectService
      .saveBatchRefObjects(formatRefObjects)
      .pipe(untilDestroyed(this))
      .subscribe({
        next: (refObjects) => {
          this.isAction = false;
          this.isAddBtnDisabled = false;
          if (refObjects) {
            this.refObjectService.reload();
          }
          this.refObjectsForSave = [];
        },
        error: () => {
          this.isAction = false;
          this.isAddBtnDisabled = false;
          this.refObjectsForSave = [];
        },
      });
  }

  getPermissions(refObjects: RefObject[]): void {
    if (refObjects?.length && this.userRights) {
      this.store.dispatch(MyUserRightsLoad({ user: this.myUser }));
    }
  }

  deleteRefObjectFormItem(refObject: FormGroup, index: number): void {
    if (refObject.controls?.id?.value) {
      this.onDeleteRefObject(refObject.value);
    } else {
      this.refObjectsFormArray.removeAt(index);
    }
    this.isAddBtnDisabled = false;
  }

  onDeleteRefObject(refObject: RefObject): void {
    this.confirmDialogService
      .open('views.dialogues.deleteRefObject')
      .pipe(untilDestroyed(this))
      .subscribe((result) => {
        if (result) {
          this.refObjectService.deleteRefObject(refObject.id);
        }
      });
  }

  onChangeQuotas(quotas: string, index: number): void {
    this.getRefObjectFormGroup(index).controls.inputTaxDeductionQuotas.patchValue(quotas);
    this.getRefObjectFormGroup(index).controls.inputTaxDeductionQuotas.markAsDirty();
    this.getFormsDiff(this.formGroup.getRawValue());
  }

  showGraph(): void {
    let links = [];
    const nodes = [];

    this.refObjects.forEach((refObject: RefObject) => {
      nodes.push(this.getNodes(refObject));
      if (refObject?.childrenIds?.length) {
        links = [...links, ...this.getLinks(refObject)];
      }
    });

    this.chartData = {
      nodes,
      links,
    };
  }

  getLinks(refObject: RefObject): { id: string; source: string; target: string }[] {
    return refObject.childrenIds.map((item) => ({
      id: `id${refObject.id}${item}`,
      source: `${refObject.id}`,
      target: `${item}`,
    }));
  }

  getNodes(refObject: RefObject): { id: string; label: string; type: string } {
    const { id, nodeType } = refObject;
    const label =
      refObject.name || refObject.firstName + (refObject.lastName ? ` ${refObject.lastName}` : '');
    return { id: id.toString(), label, type: nodeType };
  }

  openDistributionDialog(id, parentIds): void {
    this.dialog.open(RefObjectDistributionComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
      data: {
        id,
        refObjects: this.refObjects,
        parentIds,
      },
    });
  }
}
