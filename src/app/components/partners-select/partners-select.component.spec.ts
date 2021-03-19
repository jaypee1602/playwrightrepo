import { SharedTestModule } from '@app/shared/shared.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';

import { FormBuilder, FormGroup } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { fakeAsync } from '@angular/core/testing';
import { generateMockPartner } from '@app/core/models';
import { TranslateModule } from '@ngx-translate/core';
import { PartnersSelectModule } from './partners-select.module';
import { PartnersSelectComponent } from './partners-select.component';

const fb = new FormBuilder();
const formGroup: FormGroup = fb.group({
  partnerId: null,
});

describe('PartnersSelectComponent', () => {
  const createComponent = createComponentFactory({
    component: PartnersSelectComponent,
    imports: [
      PartnersSelectModule,
      SharedTestModule.forRoot(),
      TranslateModule.forRoot(),
    ],
    mocks: [ConfirmDialogService],
    declareComponent: false,
  });

  let spectator: Spectator<PartnersSelectComponent>;

  const partner = generateMockPartner();

  beforeEach(
    () =>
      (spectator = createComponent({
        detectChanges: false, // skip initial change detection
        props: { formGroup },
      })),
  );

  it('should create the app', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });

  it('should match snapshot without params', () => {
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot with isLoading=true', () => {
    spectator.setInput({
      isLoading: true,
    });
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should see select options', async () => {
    spyOn(spectator.component.onSelect, 'emit');

    spectator.setInput('partners', [partner]);

    const { debugElement } = spectator.fixture;
    spectator.detectChanges();
    const matSelect = debugElement.query(By.css('.mat-select-trigger'))
      .nativeElement;
    matSelect.click();
    spectator.detectChanges();
    await spectator.fixture.whenStable();

    const matOptions = spectator.fixture.debugElement.queryAll(
      By.css('.mat-option-text'),
    );
    expect(matOptions.length).toEqual(1);

    const optionToClick = matOptions[0].nativeElement;
    optionToClick.click();
    spectator.detectChanges();
    await spectator.fixture.whenStable();
    expect(spectator.component.onSelect.emit).toHaveBeenCalledTimes(1);

    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should call selectPartner when partners', fakeAsync(() => {
    const { component } = spectator;
    component.selectPartner = jest.fn();
    spectator.setInput('partners', [partner]);
    spectator.tick(11);
    expect(component.selectPartner).toHaveBeenCalledTimes(1);
  }));

  it('should not call selectPartner when partners=null', fakeAsync(() => {
    const { component } = spectator;
    component.selectPartner = jest.fn();
    spectator.setInput('partners', null);
    spectator.tick(11);
    expect(component.selectPartner).not.toHaveBeenCalled();
  }));

  it('should call selectPartner when selectedId', fakeAsync(() => {
    const { component } = spectator;
    component.selectPartner = jest.fn();
    spectator.setInput('selectedId', '1');
    spectator.tick(11);
    expect(component.selectPartner).toHaveBeenCalledTimes(1);
  }));

  it('should call selectPartner when selectedId=null', fakeAsync(() => {
    const { component } = spectator;
    component.selectPartner = jest.fn();
    spectator.setInput('selectedId', null);
    spectator.tick(11);
    expect(component.selectPartner).not.toHaveBeenCalled();
  }));
});
