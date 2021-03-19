import { TranslateModule } from '@ngx-translate/core';
import { SharedTestModule } from '@app/shared/shared.module';
import { FormControl, FormGroup } from '@angular/forms';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { By } from '@angular/platform-browser';
import { CategoriesSelectComponent } from './categories-select.component';

describe('CategoriesSelectComponent', () => {
  const createComponent = createComponentFactory({
    component: CategoriesSelectComponent,
    imports: [SharedTestModule.forRoot(), TranslateModule.forRoot()],
  });

  let spectator: Spectator<CategoriesSelectComponent>;

  beforeEach(() => {
    spectator = createComponent();
    spectator.setInput(
      'formGroup',
      new FormGroup({
        category: new FormControl(),
        subCategory: new FormControl(),
      }),
    );
  });

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should match snapshot with isHorizontalFields=true', () => {
    spectator.setInput('isHorizontalFields', true);
    const categories = [{ name: 'test', children: [] }];
    spectator.setInput('categories', categories);
    spectator.setInput('categoryId', 'test');
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot with isHorizontalFields=false', () => {
    spectator.setInput('isHorizontalFields', false);
    const categories = [{ name: 'test', children: [] }];
    spectator.setInput('categories', categories);
    spectator.setInput('categoryId', 'test');
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should react to category and subCategory selection', async () => {
    spyOn(spectator.component.onSelectCategory, 'emit');
    spyOn(spectator.component.onSelectSubCategory, 'emit');

    spectator.setInput('isHorizontalFields', false);
    const cat1 = { name: 'test name', subCategories: [] };
    const cat2 = { name: 'another name', subCategories: [cat1] };
    const categories = [cat2];
    spectator.setInput('categories', categories);
    spectator.setInput('isEmptyValue', true);

    const { debugElement } = spectator.fixture;
    const categorySelect = debugElement.query(
      By.css('[formcontrolname=category] .mat-select-trigger'),
    ).nativeElement;
    categorySelect.click();
    spectator.detectChanges();
    await spectator.fixture.whenStable();

    const categoryOptions = spectator.fixture.debugElement.queryAll(
      By.css('.mat-option-text'),
    );
    expect(categoryOptions.length).toEqual(2);

    let optionToClick = categoryOptions[1].nativeElement;
    optionToClick.click();
    spectator.detectChanges();
    await spectator.fixture.whenStable();
    expect(spectator.component.onSelectCategory.emit).toHaveBeenCalledTimes(1);

    const subCategorySelect = debugElement.query(
      By.css('[formcontrolname=subCategory] .mat-select-trigger'),
    ).nativeElement;
    subCategorySelect.click();
    spectator.detectChanges();
    await spectator.fixture.whenStable();

    const optionsWithSubCategory = spectator.fixture.debugElement.queryAll(
      By.css('.mat-option-text'),
    );
    expect(optionsWithSubCategory.length).toEqual(3);

    optionToClick = optionsWithSubCategory[0].nativeElement;
    optionToClick.click();
    spectator.detectChanges();
    await spectator.fixture.whenStable();
    expect(spectator.component.onSelectSubCategory.emit).toHaveBeenCalledTimes(
      1,
    );
  });
});
