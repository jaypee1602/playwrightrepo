import { TranslateModule } from '@ngx-translate/core';
import { PartnerFieldsModule } from '@app/components/forms/partner-fields/partner-fields.module';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { By } from '@angular/platform-browser';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { generateMockPartner, Partner } from '@app/core/models';
import { MatRadioModule } from '@angular/material/radio';
import { UpsertPartnerComponent } from './upsert-partner.component';

const fb = new FormBuilder();
const formGroup: FormGroup = fb.group({
  id: [null],
  name: [null, Validators.required],
  companyName: [null],
  vatId: [null],
  taxId: [null],
});

describe('UpsertPartnerComponent', () => {
  const createComponent = createComponentFactory({
    component: UpsertPartnerComponent,
    declarations: [UpsertPartnerComponent],
    imports: [
      BrowserAnimationsModule,
      ReactiveFormsModule,
      FormsModule,
      MatRadioModule,
      TranslateModule.forRoot(),
      StoreModule.forRoot(fromStore.reducers, {
        metaReducers: fromStore.metaReducers,
      }),
      PartnerFieldsModule,
    ],
  });

  let spectator: Spectator<UpsertPartnerComponent>;

  beforeEach(() => (spectator = createComponent()));

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });

  it('should emit onUpsertPartner event on click button', async () => {
    const { component } = spectator;
    const { fixture } = spectator;

    component.formGroup = formGroup;

    spyOn(component.onUpsertPartner, 'emit');
    spyOn(component.onResetForm, 'emit');

    const btnElement = fixture.debugElement.query(By.css('.add-partner'));
    btnElement.triggerEventHandler('click', null);

    expect(component.onUpsertPartner.emit).toHaveBeenCalledTimes(1);
    expect(component.formGroup.get('name').value).toBeNull();
    expect(component.onResetForm.emit).toHaveBeenCalledTimes(1);
  });

  it('should patch partner value, when partner input is set', async () => {
    const { component } = spectator;

    const partner: Partner = generateMockPartner();

    spectator.setInput('partner', partner);

    expect(component.formGroup.get('name').value).toBe(partner.name);
  });

  it('should not patch partner, when partner=null', () => {
    const { component } = spectator;
    const partner = null;

    spectator.setInput('partner', partner);

    expect(component.formGroup.get('name').value).toBeNull();
  });
});
