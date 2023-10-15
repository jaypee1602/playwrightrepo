import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormWizardService } from '@app/shared/components/form-wizard/form-wizard.service';
import { WizardStep } from '@app/shared/constants/wizard.constants';
import { NodeTypeIds } from '@app/shared/models';
import { RefObjectService } from '@app/shared/services/local';
import { UntilDestroy } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-create-ref-object',
  templateUrl: './create-ref-object.component.html',
  styleUrls: ['./create-ref-object.component.scss'],
})
export class CreateRefObjectComponent {
  public wizardStep = WizardStep;

  public refObjectType = NodeTypeIds;

  public selectedType: string = NodeTypeIds.RefPerson;

  public form: FormGroup;

  constructor(
    public formWizardService: FormWizardService,
    private fb: FormBuilder,
    private refObjectService: RefObjectService,
  ) {
    this.initPersonForm();
    this.setRefObjectIfExist();
  }

  setRefObjectIfExist() {
    if (this.formWizardService.getRefObjectId()) {
      const refObject = this.refObjectService.getRefObjectByID(this.formWizardService.getRefObjectId());
      if (refObject) {
        this.selectForm(refObject.nodeType);
      }
      this.form.patchValue(refObject);
    }
  }

  initPersonForm() {
    this.form = this.fb.group({
      firstName: [null, Validators.required],
      lastName: [null, Validators.required],
      nodeType: [NodeTypeIds.RefPerson],
    });
  }

  initNotPersonForm(nodeType) {
    this.form = this.fb.group({
      name: [null, Validators.required],
      nodeType: [nodeType],
    });
  }

  public selectForm(refObjectType: string) {
    this.selectedType = refObjectType;
    if (refObjectType === NodeTypeIds.RefPerson) {
      this.initPersonForm();
    } else {
      this.initNotPersonForm(refObjectType);
    }
  }
}
