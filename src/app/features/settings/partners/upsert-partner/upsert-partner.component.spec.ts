import {UpsertPartnerComponent} from './upsert-partner.component';
import {PartnerFieldsModule} from '@app/components/forms/partner-fields/partner-fields.module';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {By} from '@angular/platform-browser';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Partner} from '@app/core/models';

const fb = new FormBuilder();
const formGroup: FormGroup = fb.group({
  id: [''],
  name: ['name'],
  ustId: [''],
  strasse: [''],
  hausnummer: [''],
  plz: [''],
  ort: [''],
  telefonnummer: [''],
  email: [''],
  website: [''],
  kontaktperson: ['']
});

describe('UpsertPartnerComponent', () => {
  const createComponent = createComponentFactory({
    component: UpsertPartnerComponent,
    declarations: [UpsertPartnerComponent],
    imports: [
      BrowserAnimationsModule,
      StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
      PartnerFieldsModule
    ]
  });

  let spectator: Spectator<UpsertPartnerComponent>;

  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });

  it('should emit onUpsertPartner event on click button', async () => {
    const component = spectator.component;
    const fixture = spectator.fixture;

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
    const component = spectator.component;

    const partner = {
      id: '123',
      name: 'name',
      ustId: '1',
      strasse: 'strasse',
      hausnummer: 'hausnummer',
      plz: 'plz',
      ort: 'ort',
      telefonnummer: 'telefonnummer',
      email: 'email',
      website: 'website',
      kontaktperson: 'kontaktperson',
    } as Partner;

    spectator.setInput('partner', partner);

    expect(component.formGroup.get('name').value).toBe(partner.name);
  });

  it('should not patch partner, when partner=null', () => {
    const component = spectator.component;
    const partner = null;

    spectator.setInput('partner', partner);

    expect(component.formGroup.get('name').value).toBeNull();
  });
});
