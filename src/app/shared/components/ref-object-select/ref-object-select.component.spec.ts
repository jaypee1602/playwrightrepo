import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';

import { FormBuilder, FormGroup } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { generateMockRefObjects, RefObject } from '@app/core/models';
import { RefObjectSelectModule } from './ref-object-select.module';
import { RefObjectSelectComponent } from './ref-object-select.component';

const fb = new FormBuilder();
const formGroup: FormGroup = fb.group({
  refObjectId: [''],
});

describe('RefObjectSelectComponent', () => {
  const createComponent = createComponentFactory({
    component: RefObjectSelectComponent,
    imports: [RefObjectSelectModule, SharedTestModule.forRoot(), TranslateModule.forRoot()],
    mocks: [ConfirmDialogService],
    declareComponent: false,
  });

  let spectator: Spectator<RefObjectSelectComponent>;

  beforeEach(() => {
    spectator = createComponent({
      detectChanges: false, // skip initial change detection
      props: { formGroup },
    });
  });

  it('should create the app', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });

  it('should match snapshot without params', () => {
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot with known type', () => {
    const refObjects: RefObject[] = generateMockRefObjects();
    spectator = createComponent({
      props: {
        formGroup,
        refObjects,
      },
    });
    expect(spectator.query('#testSelect')).toMatchSnapshot();
  });

  it('should see select options', async () => {
    jest.spyOn(spectator.component.selectRefObject, 'emit');
    const refObjects: RefObject[] = generateMockRefObjects();

    spectator.setInput('refObjects', refObjects);
    spectator.setInput('formGroup', formGroup);

    const { debugElement } = spectator.fixture;
    const matSelect = debugElement.query(By.css('.mat-select-trigger')).nativeElement;
    matSelect.click();
    spectator.detectChanges();
    await spectator.fixture.whenStable();

    const matOptions = spectator.fixture.debugElement.queryAll(By.css('.mat-option-text'));
    expect(matOptions.length).toEqual(2);

    const optionToClick = matOptions[0].nativeElement;
    optionToClick.click();
    spectator.detectChanges();
    await spectator.fixture.whenStable();

    expect(spectator.fixture).toMatchSnapshot();
  });
});
