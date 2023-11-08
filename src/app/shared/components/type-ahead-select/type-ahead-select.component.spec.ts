import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatInputModule } from '@angular/material/input';
import { ReactiveFormsModule, FormsModule, FormGroup, FormControl } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { createComponentFactory } from '@ngneat/spectator/jest';
import { TranslateModule } from '@ngx-translate/core';
import { GenericTypeAheadSelectComponent } from './type-ahead-select.component';

describe('GenericTypeAheadSelectComponent', () => {
  const createComponent = createComponentFactory({
    component: GenericTypeAheadSelectComponent,
    imports: [
      BrowserAnimationsModule,
      ReactiveFormsModule,
      MatSelectModule,
      MatProgressSpinnerModule,
      MatAutocompleteModule,
      MatInputModule,
      FormsModule,
      TranslateModule.forRoot(),
    ],
  });

  let spectator;
  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should match snapshot with label and placeholder', () => {
    spectator.setInput('isLoading', false);
    spectator.setInput('label', 'test label');
    spectator.setInput('placeholder', 'test placeholder');
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot when isLoading=true', () => {
    spectator.setInput('isLoading', true);
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should see items and emit select event', async () => {
    jest.spyOn(spectator.component.selectedItemChange, 'emit');
    spectator.setInput('displayFn', (item) => item.name);
    const items = [{ name: 'item1' }, { name: 'item2' }];
    spectator.setInput(
      'formGroup',
      new FormGroup({
        name: new FormControl(),
      }),
    );
    spectator.setInput('items', items);

    const { fixture } = spectator;
    const inputElement = fixture.debugElement.query(By.css('input'));
    inputElement.nativeElement.dispatchEvent(new Event('focusin'));
    fixture.detectChanges();
    await fixture.whenStable();

    const matOptions = spectator.fixture.debugElement.queryAll(By.css('.mat-option-text'));
    expect(matOptions.length).toEqual(2);

    const optionToClick = matOptions[0].nativeElement;
    optionToClick.click();
    spectator.detectChanges();
    await spectator.fixture.whenStable();
    expect(spectator.component.selectedItemChange.emit).toHaveBeenCalledTimes(1);
  });
});
